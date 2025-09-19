import { useState } from 'react';
import { Check, Loader2, Star, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

export function PurchaseCard({ 
  type, 
  item, 
  isUnlocked, 
  onPurchase, 
  className = '' 
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handlePurchase = async () => {
    setIsLoading(true);
    try {
      await onPurchase(type, item.id, item.price);
    } finally {
      setIsLoading(false);
    }
  };

  const getButtonText = () => {
    if (isUnlocked) return 'Purchased';
    if (isLoading) return 'Processing...';
    return `Unlock for $${item.price} AUD`;
  };

  const getButtonIcon = () => {
    if (isUnlocked) return <Check className="w-4 h-4" />;
    if (isLoading) return <Loader2 className="w-4 h-4 animate-spin" />;
    return null;
  };

  const isMaster = item.id === 'master';
  const isPro = item.id === 'pro';
  const isBundle = type === 'bundle';

  return (
    <Card className={`relative ${className} ${isMaster ? 'border-purple-500 shadow-purple-500/20' : isPro ? 'border-blue-500 shadow-blue-500/20' : ''}`}>
      {isMaster && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            <Crown className="w-3 h-3 mr-1" />
            Most Popular
          </Badge>
        </div>
      )}
      
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2">
          {item.icon && <span className="text-2xl">{item.icon}</span>}
          {item.name}
        </CardTitle>
        <CardDescription>{item.description}</CardDescription>
        
        <div className="flex items-center justify-center gap-2 mt-4">
          <span className="text-3xl font-bold">${item.price} AUD</span>
          {item.originalPrice && (
            <>
              <span className="text-lg text-muted-foreground line-through">
                ${item.originalPrice} AUD
              </span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Save {item.savings}%
              </Badge>
            </>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <ul className="space-y-2">
          {item.features?.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        
        <Button
          onClick={handlePurchase}
          disabled={isUnlocked || isLoading}
          className={`w-full ${
            isUnlocked 
              ? 'bg-green-500 hover:bg-green-600' 
              : isMaster
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                : isPro
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'
                  : ''
          }`}
        >
          {getButtonIcon()}
          {getButtonText()}
        </Button>
        
        {isBundle && item.savings && (
          <p className="text-xs text-center text-muted-foreground">
            You save ${(item.originalPrice - item.price).toFixed(2)} AUD with this package
          </p>
        )}
      </CardContent>
    </Card>
  );
}

