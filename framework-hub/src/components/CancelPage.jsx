import { useNavigate } from 'react-router-dom';
import { X, ArrowLeft, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export function CancelPage() {
  const navigate = useNavigate();

  const handleReturnHome = () => {
    navigate('/');
  };

  const handleTryAgain = () => {
    navigate('/', { state: { openPurchase: true } });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mb-4">
            <X className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl text-orange-500">Payment Cancelled</CardTitle>
          <CardDescription className="text-lg">
            Your payment was cancelled. No charges were made to your account.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="bg-card/50 rounded-lg p-4 border">
            <h3 className="font-semibold mb-2">What happened?</h3>
            <p className="text-sm text-muted-foreground">
              You cancelled the payment process before it was completed. This is completely normal 
              and happens when you close the payment window or click the back button.
            </p>
          </div>

          <div className="bg-blue-500/10 border-blue-500/20 rounded-lg p-4 border">
            <h3 className="font-semibold mb-2 text-blue-400">Still interested?</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Our AI Prompting Frameworks are still available. You can try purchasing again 
              or browse our free content to learn more.
            </p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Preview framework content for free</li>
              <li>• Compare different package options</li>
              <li>• Read testimonials from other users</li>
            </ul>
          </div>

          <div className="space-y-3">
            <Button onClick={handleTryAgain} className="w-full">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Try Purchase Again
            </Button>
            <Button onClick={handleReturnHome} variant="outline" className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Return to Home
            </Button>
          </div>

          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              Need help? Contact our support team for assistance.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

