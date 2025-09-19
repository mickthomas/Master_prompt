import { Lock } from 'lucide-react';
import { frameworks } from '../data/frameworks';

export function FrameworkNav({ currentFramework, onFrameworkChange, isFrameworkUnlocked }) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {Object.values(frameworks).map((framework) => {
        const isUnlocked = isFrameworkUnlocked(framework.id);
        const isCurrent = currentFramework === framework.id;
        
        return (
          <button
            key={framework.id}
            onClick={() => onFrameworkChange(framework.id)}
            className={`
              relative flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-200
              ${isCurrent 
                ? `bg-gradient-to-r ${framework.color} text-white shadow-lg scale-105` 
                : isUnlocked
                  ? 'bg-card hover:bg-accent text-foreground hover:scale-105'
                  : 'bg-muted text-muted-foreground hover:bg-accent/50'
              }
            `}
          >
            <span className="text-lg">{framework.icon}</span>
            <span className="font-mono font-bold">{framework.name}</span>
            {!isUnlocked && (
              <Lock className="w-4 h-4 ml-1" />
            )}
          </button>
        );
      })}
    </div>
  );
}


