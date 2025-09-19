import { useState } from 'react';
import { X, ShoppingCart, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { PurchaseCard } from './PurchaseCard';
import { frameworks, bundles } from '../data/frameworks';

export function PurchaseSidebar({
  isOpen,
  onClose,
  currentFramework,
  isFrameworkUnlocked,
  onPurchase,
  getUnlockedFrameworksCount
}) {
  const [activeTab, setActiveTab] = useState('bundles');

  if (!isOpen) return null;

  const currentFrameworkData = frameworks[currentFramework];
  const unlockedCount = getUnlockedFrameworksCount();
  const totalFrameworks = Object.keys(frameworks).length;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-end">
      <div className="w-full max-w-md bg-background h-full overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-background border-b p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Choose Your Package
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4 space-y-6">
          {/* Progress */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Your Progress</CardTitle>
              <CardDescription>
                {unlockedCount} of {totalFrameworks} frameworks unlocked
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(unlockedCount / totalFrameworks) * 100}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {unlockedCount === totalFrameworks ? 'All frameworks unlocked!' : `${totalFrameworks - unlockedCount} more to go`}
              </p>
            </CardContent>
          </Card>

          {/* Tabs */}
          <div className="flex gap-2">
            <Button
              variant={activeTab === 'bundles' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('bundles')}
              className="flex-1"
            >
              <Zap className="w-4 h-4 mr-1" />
              Packages
            </Button>
            <Button
              variant={activeTab === 'individual' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('individual')}
              className="flex-1"
            >
              Individual
            </Button>
          </div>

          {/* Bundle Packages */}
          {activeTab === 'bundles' && (
            <div className="space-y-4">
              {bundles.map((bundle) => (
                <PurchaseCard
                  key={bundle.id}
                  type="bundle"
                  item={bundle}
                  isUnlocked={false} // Bundles are always purchasable
                  onPurchase={onPurchase}
                />
              ))}
            </div>
          )}

          {/* Individual Framework Purchase */}
          {activeTab === 'individual' && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="font-semibold mb-2">Current Framework</h3>
                <PurchaseCard
                  type="framework"
                  item={currentFrameworkData}
                  isUnlocked={isFrameworkUnlocked(currentFramework)}
                  onPurchase={onPurchase}
                />
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">All Frameworks</h3>
                <div className="grid gap-3">
                  {Object.values(frameworks).map((framework) => (
                    <div key={framework.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{framework.icon}</span>
                        <div>
                          <p className="font-medium text-sm">{framework.name}</p>
                          <p className="text-xs text-muted-foreground">${framework.price} AUD</p>
                        </div>
                      </div>
                      {isFrameworkUnlocked(framework.id) ? (
                        <Badge className="bg-green-100 text-green-800">Owned</Badge>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => onPurchase('framework', framework.id, framework.price, framework.name)}>
                          Buy
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Upsell Message */}
          {unlockedCount > 0 && unlockedCount < totalFrameworks && (
            <Card className="border-orange-200 bg-orange-50/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-orange-600" />
                  <p className="font-medium text-orange-800">Complete Your Collection</p>
                </div>
                <p className="text-sm text-orange-700">
                  You're {totalFrameworks - unlockedCount} framework{totalFrameworks - unlockedCount !== 1 ? 's' : ''} away from the complete set.
                  Save money with a package deal!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}


