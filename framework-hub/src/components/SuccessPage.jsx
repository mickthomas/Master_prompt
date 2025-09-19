import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Check, ArrowRight, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useStripe } from '../hooks/useStripe';

export function SuccessPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { checkPaymentStatus } = useStripe();
  const [paymentData, setPaymentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    
    if (sessionId) {
      checkPaymentStatus(sessionId)
        .then(data => {
          setPaymentData(data);
          
          // Update local storage with purchased items
          if (data.status === 'paid') {
            const metadata = data.metadata;
            const packageType = metadata.package_type;
            const frameworks = metadata.frameworks ? JSON.parse(metadata.frameworks) : [];
            
            if (packageType === 'individual' && frameworks.length > 0) {
              const existing = JSON.parse(localStorage.getItem('purchasedFrameworks') || '[]');
              const updated = [...new Set([...existing, ...frameworks])];
              localStorage.setItem('purchasedFrameworks', JSON.stringify(updated));
            } else if (packageType !== 'individual') {
              const existing = JSON.parse(localStorage.getItem('purchasedBundles') || '[]');
              const updated = [...new Set([...existing, packageType])];
              localStorage.setItem('purchasedBundles', JSON.stringify(updated));
              
              // Also unlock the frameworks
              const existingFrameworks = JSON.parse(localStorage.getItem('purchasedFrameworks') || '[]');
              const updatedFrameworks = [...new Set([...existingFrameworks, ...frameworks])];
              localStorage.setItem('purchasedFrameworks', JSON.stringify(updatedFrameworks));
            }
          }
        })
        .catch(error => {
          console.error('Error checking payment status:', error);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [searchParams, checkPaymentStatus]);

  const handleContinue = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Verifying your payment...</p>
        </div>
      </div>
    );
  }

  if (!paymentData || paymentData.status !== 'paid') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-red-500">Payment Verification Failed</CardTitle>
            <CardDescription>
              We couldn't verify your payment. Please contact support if you believe this is an error.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={handleContinue} variant="outline">
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { metadata } = paymentData;
  const packageType = metadata.package_type;
  const packageName = metadata.package_name;
  const frameworks = metadata.frameworks ? JSON.parse(metadata.frameworks) : [];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="max-w-2xl w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl text-green-500">Payment Successful!</CardTitle>
          <CardDescription className="text-lg">
            Thank you for your purchase. Your frameworks have been unlocked.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="bg-card/50 rounded-lg p-4 border">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              {packageType === 'master' && <Crown className="w-5 h-5 text-yellow-500" />}
              Purchase Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Package:</span>
                <span className="font-medium">{packageName}</span>
              </div>
              <div className="flex justify-between">
                <span>Amount:</span>
                <span className="font-medium">
                  ${(paymentData.amount_total / 100).toFixed(2)} {paymentData.currency.toUpperCase()}
                </span>
              </div>
              {paymentData.customer_email && (
                <div className="flex justify-between">
                  <span>Email:</span>
                  <span className="font-medium">{paymentData.customer_email}</span>
                </div>
              )}
            </div>
          </div>

          {frameworks.length > 0 && (
            <div className="bg-card/50 rounded-lg p-4 border">
              <h3 className="font-semibold mb-2">Unlocked Frameworks</h3>
              <div className="grid grid-cols-2 gap-2">
                {frameworks.map((framework) => (
                  <div key={framework} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="capitalize">{framework}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-blue-500/10 border-blue-500/20 rounded-lg p-4 border">
            <h3 className="font-semibold mb-2 text-blue-400">What's Next?</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Access your frameworks from the main navigation</li>
              <li>• Download templates and examples</li>
              <li>• Join our private community (for bundle purchases)</li>
              <li>• Check your email for additional resources</li>
            </ul>
          </div>

          <div className="text-center">
            <Button onClick={handleContinue} className="w-full">
              Start Using Your Frameworks <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

