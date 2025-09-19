import { useState, useEffect } from 'react';
import { useStripe } from './useStripe';
import { useAuth } from './useAuth';

export function usePaywall() {
  const [purchasedFrameworks, setPurchasedFrameworks] = useState(new Set());
  const [purchasedBundles, setPurchasedBundles] = useState(new Set());
  const { createCheckoutSession, loading: stripeLoading, error: stripeError } = useStripe();
  const { user, isAuthenticated } = useAuth();

  // Load purchased items from user data when authenticated
  useEffect(() => {
    if (isAuthenticated && user?.purchased_frameworks) {
      setPurchasedFrameworks(new Set(user.purchased_frameworks));
    } else if (!isAuthenticated) {
      // Clear purchased frameworks when not authenticated
      setPurchasedFrameworks(new Set());
      setPurchasedBundles(new Set());
    }
  }, [isAuthenticated, user]);

  const purchaseFramework = (frameworkId) => {
    setPurchasedFrameworks(prev => new Set([...prev, frameworkId]));
  };

  const purchaseBundle = (bundleId) => {
    setPurchasedBundles(prev => new Set([...prev, bundleId]));
    
    // Unlock frameworks based on bundle purchased
    if (bundleId === 'essential') {
      setPurchasedFrameworks(prev => new Set([...prev, 'focus', 'motion']));
    } else if (bundleId === 'pro') {
      setPurchasedFrameworks(prev => new Set([...prev, 'focus', 'motion', 'report']));
    } else if (bundleId === 'expert') {
      setPurchasedFrameworks(prev => new Set([...prev, 'focus', 'motion', 'report', 'rhythm']));
    } else if (bundleId === 'master') {
      setPurchasedFrameworks(new Set(['focus', 'motion', 'report', 'rhythm', 'coder']));
    }
  };

  const isFrameworkUnlocked = (frameworkId) => {
    return purchasedFrameworks.has(frameworkId) || 
           purchasedBundles.has('master') ||
           (purchasedBundles.has('expert') && ['focus', 'motion', 'report', 'rhythm'].includes(frameworkId)) ||
           (purchasedBundles.has('pro') && ['focus', 'motion', 'report'].includes(frameworkId)) ||
           (purchasedBundles.has('essential') && ['focus', 'motion'].includes(frameworkId));
  };

  const hasPremiumAccess = () => {
    return purchasedBundles.has('master');
  };

  const getUnlockedFrameworksCount = () => {
    if (purchasedBundles.has('master')) {
      return 5;
    } else if (purchasedBundles.has('expert')) {
      return 4;
    } else if (purchasedBundles.has('pro')) {
      return 3;
    } else if (purchasedBundles.has('essential')) {
      return 2;
    }
    return purchasedFrameworks.size;
  };

  const processStripePayment = async (type, id, price, packageName) => {
    try {
      let packageData;
      
      if (type === 'framework') {
        packageData = {
          package_type: 'individual',
          package_name: packageName,
          price: price,
          frameworks: [id]
        };
      } else if (type === 'bundle') {
        const bundleFrameworks = {
          'essential': ['focus', 'motion'],
          'pro': ['focus', 'motion', 'report'],
          'expert': ['focus', 'motion', 'report', 'rhythm'],
          'master': ['focus', 'motion', 'report', 'rhythm', 'coder']
        };
        
        packageData = {
          package_type: id,
          package_name: packageName,
          price: price,
          frameworks: bundleFrameworks[id] || []
        };
      }

      await createCheckoutSession(packageData);
      
    } catch (error) {
      console.error('Payment processing error:', error);
      throw error;
    }
  };

  const simulatePurchase = async (type, id, price, packageName) => {
    // For development/testing, you can still use simulation
    // In production, this would call processStripePayment
    
    // Uncomment the line below to use real Stripe payments
    // return await processStripePayment(type, id, price, packageName);
    
    // Simulate payment processing for testing
    return new Promise((resolve) => {
      setTimeout(() => {
        if (type === 'framework') {
          purchaseFramework(id);
        } else if (type === 'bundle') {
          purchaseBundle(id);
        }
        resolve({ success: true, message: 'Purchase successful!' });
      }, 1500);
    });
  };

  return {
    purchasedFrameworks,
    purchasedBundles,
    isFrameworkUnlocked,
    hasPremiumAccess,
    getUnlockedFrameworksCount,
    simulatePurchase,
    processStripePayment,
    stripeLoading,
    stripeError
  };
}


