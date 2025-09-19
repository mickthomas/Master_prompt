import { useState, useEffect } from 'react';
import { X, ShoppingBag, Calendar, CreditCard, Package, User, Mail, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { frameworks } from '../data/frameworks';

export function SettingsTab({ isOpen, onClose, onPurchase }) {
  const [activeTab, setActiveTab] = useState('account');
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { user, getUserPurchases, logout } = useAuth();

  useEffect(() => {
    if (isOpen && activeTab === 'purchases') {
      loadPurchases();
    }
  }, [isOpen, activeTab]);

  const loadPurchases = async () => {
    setLoading(true);
    setError('');
    
    try {
      const result = await getUserPurchases();
      if (result.success) {
        setPurchases(result.purchases);
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError('Failed to load purchase history');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatPrice = (amount) => {
    return `$${(amount / 100).toFixed(2)} AUD`;
  };

  const getFrameworkNames = (frameworkIds) => {
    return frameworkIds.map(id => frameworks[id]?.name || id).join(', ');
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'pending':
        return 'Pending';
      case 'failed':
        return 'Failed';
      case 'refunded':
        return 'Refunded';
      default:
        return 'Unknown';
    }
  };

  const handleLogout = async () => {
    await logout();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold">Account Settings</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-120px)]">
          {/* Sidebar */}
          <div className="w-64 border-r border-border p-4">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('account')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeTab === 'account' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-muted'
                }`}
              >
                <User className="w-4 h-4" />
                Account Info
              </button>
              
              <button
                onClick={() => setActiveTab('purchases')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeTab === 'purchases' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-muted'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                Purchase History
              </button>
              
              <button
                onClick={() => setActiveTab('frameworks')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeTab === 'frameworks' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-muted'
                }`}
              >
                <Package className="w-4 h-4" />
                My Frameworks
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Account Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                      <Mail className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{user?.email}</p>
                        <p className="text-sm text-muted-foreground">Email Address</p>
                      </div>
                    </div>
                    
                    {(user?.first_name || user?.last_name) && (
                      <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                        <User className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">
                            {[user?.first_name, user?.last_name].filter(Boolean).join(' ')}
                          </p>
                          <p className="text-sm text-muted-foreground">Full Name</p>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
                      <Calendar className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">
                          {user?.created_at ? formatDate(user.created_at) : 'Unknown'}
                        </p>
                        <p className="text-sm text-muted-foreground">Member Since</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <User className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'purchases' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Purchase History</h3>
                  <button
                    onClick={loadPurchases}
                    className="text-sm text-primary hover:underline"
                  >
                    Refresh
                  </button>
                </div>

                {loading && (
                  <div className="flex items-center justify-center py-8">
                    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}

                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                  </div>
                )}

                {!loading && !error && purchases.length === 0 && (
                  <div className="text-center py-8">
                    <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">No purchases yet</p>
                    <button
                      onClick={() => {
                        onClose();
                        onPurchase?.();
                      }}
                      className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      Browse Frameworks
                    </button>
                  </div>
                )}

                {!loading && !error && purchases.length > 0 && (
                  <div className="space-y-4">
                    {purchases.map((purchase) => (
                      <div key={purchase.id} className="border border-border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              {getStatusIcon(purchase.status)}
                              <span className="font-medium">
                                {purchase.bundle_type === 'individual' 
                                  ? `${getFrameworkNames(purchase.framework_ids)} Framework`
                                  : `${purchase.bundle_type.charAt(0).toUpperCase() + purchase.bundle_type.slice(1)} Bundle`
                                }
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {getFrameworkNames(purchase.framework_ids)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{formatPrice(purchase.amount)}</p>
                            <p className="text-sm text-muted-foreground">
                              {getStatusText(purchase.status)}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(purchase.created_at)}
                          </div>
                          {purchase.stripe_session_id && (
                            <div className="flex items-center gap-1">
                              <CreditCard className="w-3 h-3" />
                              Stripe Payment
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'frameworks' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold">My Frameworks</h3>
                
                <div className="grid gap-4">
                  {Object.entries(frameworks).map(([id, framework]) => {
                    const isUnlocked = user?.purchased_frameworks?.includes(id);
                    
                    return (
                      <div key={id} className={`border rounded-lg p-4 ${
                        isUnlocked ? 'border-green-200 bg-green-50' : 'border-border'
                      }`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{framework.icon}</span>
                            <div>
                              <h4 className="font-medium">{framework.name}</h4>
                              <p className="text-sm text-muted-foreground">{framework.subtitle}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {isUnlocked ? (
                              <div className="flex items-center gap-1 text-green-600">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-sm font-medium">Unlocked</span>
                              </div>
                            ) : (
                              <button
                                onClick={() => {
                                  onClose();
                                  onPurchase?.(id);
                                }}
                                className="text-sm text-primary hover:underline"
                              >
                                Purchase
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

