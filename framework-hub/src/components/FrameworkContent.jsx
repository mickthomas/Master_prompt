import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Lock, Eye } from 'lucide-react';

export function FrameworkContent({ framework, isUnlocked }) {
  if (!framework) return null;

  return (
    <div key={framework.id} className="space-y-8">
      {/* Hero Section */}
      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${framework.color} p-8 text-white`}>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">{framework.icon}</span>
            <div>
              <h1 className="text-4xl font-bold font-mono">{framework.name}</h1>
              <p className="text-xl opacity-90">{framework.subtitle}</p>
            </div>
          </div>
          <p className="text-lg opacity-80 max-w-2xl">{framework.description}</p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
      </div>

      {/* Introduction Section */}
      {framework.introduction && (
        <Card key={`${framework.id}-introduction`} className="border-muted-foreground/20 bg-muted/20">
          <CardHeader>
            <CardTitle className="text-foreground">Introduction</CardTitle>
            <CardDescription>Guiding principles for using the {framework.name} framework</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-foreground">
              <pre className="whitespace-pre-wrap text-sm bg-background p-4 rounded-lg overflow-x-auto">
                {framework.introduction}
              </pre>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Framework Sections */}
      <div className="grid gap-6">
        {framework.sections.map((section, index) => {
          const isVisible = isUnlocked || index === 0; // Show first section as preview
          
          return (
            <Card key={`${framework.id}-${section.letter}`} className={`relative ${!isVisible ? 'opacity-60' : ''}`}>
              {!isVisible && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-lg flex items-center justify-center z-10">
                  <div className="text-center">
                    <Lock className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Unlock to view this section</p>
                  </div>
                </div>
              )}
              
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${framework.color} flex items-center justify-center text-white font-bold text-xl`}>
                    {section.letter}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      {section.title}
                      {!isUnlocked && index === 0 && (
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          <Eye className="w-3 h-3 mr-1" />
                          Preview
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap text-sm bg-muted p-4 rounded-lg overflow-x-auto">
                    {isVisible ? section.content : section.content.substring(0, 200) + '...'}
                  </pre>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Example Section */}
      {isUnlocked && (
        <Card key={`${framework.id}-example`} className="border-green-200 bg-green-50/50">
          <CardHeader>
            <CardTitle className="text-green-800">🎯 Complete Example</CardTitle>
            <CardDescription>A fully constructed prompt using the {framework.name} framework</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-green-100 p-4 rounded-lg">
              <p className="text-sm text-green-800 italic">{framework.example}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

