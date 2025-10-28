import { Scan } from "lucide-react";

interface LoadingAnimationProps {
  message?: string;
}

export const LoadingAnimation = ({ message = "Loading..." }: LoadingAnimationProps) => {
  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center animate-fade-in">
      <div className="flex flex-col items-center gap-8">
        {/* Main animated circle */}
        <div className="relative w-32 h-32">
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-primary opacity-30 blur-xl animate-spin" style={{ animationDuration: '3s' }} />
          
          {/* Rotating gradient border */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-primary p-1 animate-spin" style={{ animationDuration: '2s' }}>
            <div className="w-full h-full rounded-full bg-background" />
          </div>
          
          {/* Inner content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <Scan className="h-12 w-12 text-primary animate-pulse" />
              {/* Scanning line effect */}
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-accent to-transparent animate-pulse" 
                     style={{ 
                       position: 'absolute',
                       top: '50%',
                       animation: 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                     }} 
                />
              </div>
            </div>
          </div>
          
          {/* Orbiting dots */}
          <div className="absolute inset-0 animate-spin" style={{ animationDuration: '4s' }}>
            <div className="absolute top-0 left-1/2 w-2 h-2 -ml-1 rounded-full bg-primary" />
          </div>
          <div className="absolute inset-0 animate-spin" style={{ animationDuration: '4s', animationDelay: '1s' }}>
            <div className="absolute top-0 left-1/2 w-2 h-2 -ml-1 rounded-full bg-secondary" />
          </div>
        </div>
        
        {/* Loading text with typing effect */}
        <div className="text-center space-y-2">
          <p className="text-xl font-semibold text-foreground">
            {message}
          </p>
          <div className="flex justify-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0s' }} />
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.2s' }} />
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>
    </div>
  );
};
