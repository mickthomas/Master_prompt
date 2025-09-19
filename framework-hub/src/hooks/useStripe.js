import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { useAuth } from './useAuth';

// Replace with your Stripe publishable key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_51234567890abcdef');

export function useStripe() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { apiRequest } = useAuth();

  const createCheckoutSession = async (packageData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiRequest('/api/stripe/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify(packageData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create checkout session');
      }

      const { sessionId } = await response.json();
      
      // Redirect to Stripe Checkout
      const stripe = await stripePromise;
      const { error } = await stripe.redirectToCheckout({
        sessionId: sessionId,
      });

      if (error) {
        throw new Error(error.message);
      }

    } catch (err) {
      setError(err.message);
      console.error('Stripe checkout error:', err);
    } finally {
      setLoading(false);
    }
  };

  const checkPaymentStatus = async (sessionId) => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
      
      const response = await fetch(`${backendUrl}/api/stripe/payment-status/${sessionId}`);
      
      if (!response.ok) {
        throw new Error('Failed to check payment status');
      }

      return await response.json();
    } catch (err) {
      console.error('Payment status check error:', err);
      throw err;
    }
  };

  return {
    createCheckoutSession,
    checkPaymentStatus,
    loading,
    error,
  };
}

