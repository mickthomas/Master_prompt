from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime
import json

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    first_name = db.Column(db.String(50), nullable=True)
    last_name = db.Column(db.String(50), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationship to purchases
    purchases = db.relationship('Purchase', backref='user', lazy=True, cascade='all, delete-orphan')
    
    def __init__(self, email, password, first_name=None, last_name=None):
        self.email = email.lower().strip()
        self.set_password(password)
        self.first_name = first_name
        self.last_name = last_name
    
    def set_password(self, password):
        """Hash and set the user's password"""
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        """Check if the provided password matches the user's password"""
        return check_password_hash(self.password_hash, password)
    
    def get_purchased_frameworks(self):
        """Get a list of framework IDs that the user has purchased"""
        purchased_frameworks = set()
        for purchase in self.purchases:
            if purchase.status == 'completed':
                purchased_frameworks.update(purchase.framework_ids)
        return list(purchased_frameworks)
    
    def has_framework(self, framework_id):
        """Check if the user has purchased a specific framework"""
        return framework_id in self.get_purchased_frameworks()
    
    def to_dict(self):
        """Convert user object to dictionary for JSON serialization"""
        return {
            'id': self.id,
            'email': self.email,
            'first_name': self.first_name,
            'last_name': self.last_name,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'purchased_frameworks': self.get_purchased_frameworks()
        }

class Purchase(db.Model):
    __tablename__ = 'purchases'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    stripe_session_id = db.Column(db.String(255), unique=True, nullable=True)
    stripe_payment_intent_id = db.Column(db.String(255), nullable=True)
    amount = db.Column(db.Integer, nullable=False)  # Amount in cents
    currency = db.Column(db.String(3), default='AUD')
    framework_ids = db.Column(db.JSON, nullable=False)  # List of framework IDs purchased
    bundle_type = db.Column(db.String(50), nullable=True)  # individual, essential, pro, expert, master
    status = db.Column(db.String(20), default='pending')  # pending, completed, failed, refunded
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def __init__(self, user_id, amount, framework_ids, bundle_type=None, stripe_session_id=None):
        self.user_id = user_id
        self.amount = amount
        self.framework_ids = framework_ids if isinstance(framework_ids, list) else [framework_ids]
        self.bundle_type = bundle_type
        self.stripe_session_id = stripe_session_id
    
    def to_dict(self):
        """Convert purchase object to dictionary for JSON serialization"""
        return {
            'id': self.id,
            'user_id': self.user_id,
            'amount': self.amount,
            'currency': self.currency,
            'framework_ids': self.framework_ids,
            'bundle_type': self.bundle_type,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
