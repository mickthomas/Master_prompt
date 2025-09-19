import os
import stripe
from flask import Blueprint, request, jsonify, current_app
from flask_cors import cross_origin
from flask_jwt_extended import jwt_required, get_jwt_identity
import json

from ..models.user import db, User, Purchase

stripe_bp = Blueprint('stripe', __name__)

# Set your Stripe secret key (use environment variable in production)
stripe.api_key = os.environ.get('STRIPE_SECRET_KEY', 'sk_test_51234567890abcdef')  # Replace with your test key

# Your domain for redirect URLs
YOUR_DOMAIN = os.environ.get('YOUR_DOMAIN', 'http://localhost:3000')

@stripe_bp.route('/create-checkout-session', methods=['POST'])
@jwt_required()
@cross_origin()
def create_checkout_session():
    try:
        # Get current user
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        data = request.get_json()
        
        # Extract package information from request
        package_type = data.get('package_type')
        package_name = data.get('package_name')
        price = data.get('price')
        frameworks = data.get('frameworks', [])
        
        # Create purchase record
        purchase = Purchase(
            user_id=current_user_id,
            amount=int(price * 100),  # Store in cents
            framework_ids=frameworks,
            bundle_type=package_type
        )
        
        # Define line items based on package
        line_items = []
        
        if package_type == 'individual':
            line_items.append({
                'price_data': {
                    'currency': 'aud',
                    'product_data': {
                        'name': f'{package_name} Framework',
                        'description': f'Access to the {package_name} AI Prompting Framework',
                    },
                    'unit_amount': int(price * 100),  # Stripe expects amount in cents
                },
                'quantity': 1,
            })
        else:
            # Bundle packages
            description_map = {
                'essential': 'Access to 2 frameworks of your choice',
                'pro': 'Access to 3 frameworks + advanced techniques',
                'master': 'Access to all 4 frameworks + bonus content'
            }
            
            line_items.append({
                'price_data': {
                    'currency': 'aud',
                    'product_data': {
                        'name': f'{package_name} Bundle',
                        'description': description_map.get(package_type.lower(), 'Framework bundle'),
                    },
                    'unit_amount': int(price * 100),  # Stripe expects amount in cents
                },
                'quantity': 1,
            })

        # Create Stripe Checkout Session
        checkout_session = stripe.checkout.Session.create(
            payment_method_types=['card'],
            line_items=line_items,
            mode='payment',
            success_url=YOUR_DOMAIN + '/success?session_id={CHECKOUT_SESSION_ID}',
            cancel_url=YOUR_DOMAIN + '/cancel',
            metadata={
                'package_type': package_type,
                'package_name': package_name,
                'frameworks': json.dumps(frameworks) if frameworks else '',
            }
        )
        
        return jsonify({'sessionId': checkout_session.id})
        
    except Exception as e:
        current_app.logger.error(f'Error creating checkout session: {str(e)}')
        return jsonify({'error': str(e)}), 400

@stripe_bp.route('/webhook', methods=['POST'])
def stripe_webhook():
    payload = request.get_data(as_text=True)
    sig_header = request.headers.get('Stripe-Signature')
    
    # Replace with your webhook endpoint secret
    endpoint_secret = os.environ.get('STRIPE_WEBHOOK_SECRET', 'whsec_test_secret')
    
    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, endpoint_secret
        )
    except ValueError as e:
        # Invalid payload
        current_app.logger.error(f'Invalid payload: {e}')
        return 'Invalid payload', 400
    except stripe.error.SignatureVerificationError as e:
        # Invalid signature
        current_app.logger.error(f'Invalid signature: {e}')
        return 'Invalid signature', 400

    # Handle the event
    if event['type'] == 'checkout.session.completed':
        session = event['data']['object']
        
        # Fulfill the purchase
        fulfill_order(session)
        
    elif event['type'] == 'payment_intent.succeeded':
        payment_intent = event['data']['object']
        current_app.logger.info(f'Payment succeeded: {payment_intent.id}')
        
    else:
        current_app.logger.info(f'Unhandled event type: {event["type"]}')

    return jsonify({'status': 'success'})

def fulfill_order(session):
    """
    Fulfill the order after successful payment
    This is where you would:
    - Update user's access permissions
    - Send confirmation email
    - Update database records
    - Log the transaction
    """
    try:
        customer_email = session.get('customer_details', {}).get('email')
        package_type = session['metadata'].get('package_type')
        package_name = session['metadata'].get('package_name')
        frameworks = session['metadata'].get('frameworks')
        
        current_app.logger.info(f'Fulfilling order for {customer_email}:')
        current_app.logger.info(f'Package: {package_name} ({package_type})')
        current_app.logger.info(f'Frameworks: {frameworks}')
        current_app.logger.info(f'Session ID: {session.id}')
        current_app.logger.info(f'Payment Status: {session.payment_status}')
        
        # TODO: Implement actual order fulfillment logic
        # - Update user database with purchased frameworks
        # - Send confirmation email
        # - Generate access tokens/keys
        # - Update user permissions
        
        return True
        
    except Exception as e:
        current_app.logger.error(f'Error fulfilling order: {str(e)}')
        return False

@stripe_bp.route('/payment-status/<session_id>', methods=['GET'])
@cross_origin()
def get_payment_status(session_id):
    """
    Check the payment status of a checkout session
    """
    try:
        session = stripe.checkout.Session.retrieve(session_id)
        
        return jsonify({
            'status': session.payment_status,
            'customer_email': session.customer_details.email if session.customer_details else None,
            'amount_total': session.amount_total,
            'currency': session.currency,
            'metadata': session.metadata
        })
        
    except Exception as e:
        current_app.logger.error(f'Error retrieving payment status: {str(e)}')
        return jsonify({'error': str(e)}), 400

