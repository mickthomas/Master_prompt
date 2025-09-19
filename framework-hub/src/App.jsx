import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, Sparkles, User, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { FrameworkNav } from './components/FrameworkNav';
import { FrameworkContent } from './components/FrameworkContent';
import { PurchaseSidebar } from './components/PurchaseSidebar';
import { SettingsTab } from './components/SettingsTab';
import { LandingPage } from './components/LandingPage';
import { SuccessPage } from './components/SuccessPage';
import { CancelPage } from './components/CancelPage';
import { AuthModal } from './components/AuthModal';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { usePaywall } from './hooks/usePaywall';
import { frameworks } from './data/frameworks';
import './App.css';

function AppContent() {
  const [currentView, setCurrentView] = useState("landing"); // 'landing' or 'frameworks'
  const [currentFramework, setCurrentFramework] = useState("focus");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSettingsTab, setShowSettingsTab] = useState(false);
  const location = useLocation();
  
  const { user, isAuthenticated, logout } = useAuth();
  const {
    isFrameworkUnlocked,
    getUnlockedFrameworksCount,
    simulatePurchase,
    processStripePayment,
    stripeLoading
  } = usePaywall();

  // Check if we should open purchase sidebar from navigation state
  useEffect(() => {
    if (location.state?.openPurchase) {
      setSidebarOpen(true);
    }
  }, [location.state]);

  const handlePurchase = async (type, id, price, packageName) => {
    try {
      // Use Stripe for real payments (uncomment for production)
      // await processStripePayment(type, id, price, packageName);
      
      // For now, use simulation (comment out for production)
      const result = await simulatePurchase(type, id, price, packageName);
      if (result.success) {
        setShowSuccessMessage(true);
        setTimeout(() => setShowSuccessMessage(false), 3000);
        setSidebarOpen(false);
      }
    } catch (error) {
      console.error('Purchase failed:', error);
    }
  };

  const handleGetStarted = () => {
    setSidebarOpen(true);
  };

  const handleNavigateToFrameworks = () => {
    setCurrentView('frameworks');
  };

  const handleNavigateToLanding = () => {
    setCurrentView('landing');
  };

  const currentFrameworkData = frameworks[currentFramework];
  const unlockedCount = getUnlockedFrameworksCount();

  if (currentView === 'landing') {
    return (
      <div className="min-h-screen bg-background text-foreground">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">FH</span>
                  </div>
                  <span className="font-semibold text-lg">Framework Hub</span>
                </div>
                <span className="text-sm text-muted-foreground hidden sm:block">Premium AI Prompt Frameworks</span>
              </div>

              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  onClick={handleNavigateToFrameworks}
                  className="hidden sm:flex"
                >
                  View Frameworks
                </Button>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{unlockedCount}/5 frameworks</span>
                <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
                    style={{ width: `${(unlockedCount / 5) * 100}%` }}
                  />
                </div>
                </div>
                
                {/* User Settings Button */}
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline">{user?.first_name || 'Account'}</span>
                  </Button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                      <div className="p-2">
                        <button
                          onClick={() => {
                            setShowSettingsTab(true);
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md"
                        >
                          <Settings className="w-4 h-4" />
                          Settings
                        </button>
                        <button
                          onClick={() => {
                            logout();
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md text-red-600"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                
                <Button 
                  onClick={() => setSidebarOpen(true)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Unlock Frameworks</span>
                  <span className="sm:hidden">Shop</span>
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Landing Page Content */}
        <LandingPage onGetStarted={handleGetStarted} />

        {/* Purchase Sidebar */}
        <PurchaseSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          currentFramework={currentFramework}
          isFrameworkUnlocked={isFrameworkUnlocked}
          onPurchase={handlePurchase}
          getUnlockedFrameworksCount={getUnlockedFrameworksCount}
        />

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Purchase successful! Framework unlocked.
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={handleNavigateToLanding}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">FH</span>
                </div>
                <span className="font-semibold text-lg">Framework Hub</span>
              </button>
              <span className="text-sm text-muted-foreground hidden sm:block">Premium AI Prompt Frameworks</span>
            </div>

            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={handleNavigateToLanding}
                className="hidden sm:flex"
              >
                Back to Landing
              </Button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{unlockedCount}/5 frameworks</span>
                <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
                    style={{ width: `${(unlockedCount / 5) * 100}%` }}
                  />
                </div>
              </div>
              
              {/* User Settings Button */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{user?.first_name || 'Account'}</span>
                </Button>
                
                {showUserMenu && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                    <div className="p-2">
                      <button
                        onClick={() => {
                          setShowSettingsTab(true);
                          setShowUserMenu(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md"
                      >
                        <Settings className="w-4 h-4" />
                        Settings
                      </button>
                      <button
                        onClick={() => {
                          logout();
                          setShowUserMenu(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md text-red-600"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <Button 
                onClick={() => setSidebarOpen(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Unlock Frameworks</span>
                <span className="sm:hidden">Shop</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Framework Navigation */}
          <FrameworkNav
            currentFramework={currentFramework}
            onFrameworkChange={setCurrentFramework}
            isFrameworkUnlocked={isFrameworkUnlocked}
          />

          {/* Framework Content */}
          <FrameworkContent
            framework={currentFrameworkData}
            isUnlocked={isFrameworkUnlocked(currentFramework)}
          />

          {/* Unlock CTA for locked frameworks */}
          {!isFrameworkUnlocked(currentFramework) && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto space-y-4">
                <h3 className="text-2xl font-bold">Unlock the Full {currentFrameworkData.name} Framework</h3>
                <p className="text-muted-foreground">
                  Get access to all sections, examples, and advanced techniques for just ${currentFrameworkData.price} AUD
                </p>
                <Button 
                  size="lg"
                  onClick={() => setSidebarOpen(true)}
                  className={`bg-gradient-to-r ${currentFrameworkData.color} hover:opacity-90 text-white px-8`}
                >
                  Unlock Now - ${currentFrameworkData.price} AUD
                </Button>
                <p className="text-xs text-muted-foreground">
                  Or save with a package deal →
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Purchase Sidebar */}
      <PurchaseSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentFramework={currentFramework}
        isFrameworkUnlocked={isFrameworkUnlocked}
        onPurchase={handlePurchase}
        getUnlockedFrameworksCount={getUnlockedFrameworksCount}
      />

      {/* Settings Tab */}
      <SettingsTab
        isOpen={showSettingsTab}
        onClose={() => setShowSettingsTab(false)}
        user={user}
        onPurchase={handlePurchase}
        getUnlockedFrameworksCount={getUnlockedFrameworksCount}
        isFrameworkUnlocked={isFrameworkUnlocked}
      />

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          Purchase successful! Framework unlocked.
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={
            <ProtectedRoute>
              <AppContent />
            </ProtectedRoute>
          } />
          <Route path="/success" element={
            <ProtectedRoute>
              <SuccessPage />
            </ProtectedRoute>
          } />
          <Route path="/cancel" element={
            <ProtectedRoute>
              <CancelPage />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

