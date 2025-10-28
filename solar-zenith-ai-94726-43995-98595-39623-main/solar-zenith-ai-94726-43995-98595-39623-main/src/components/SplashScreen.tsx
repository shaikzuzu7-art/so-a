import { useEffect, useState } from "react";
import { Sun, Zap, Sparkles } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500); // Wait for fade out animation
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="relative animate-in zoom-in duration-700">
        {/* Outer pulsing ring */}
        <div className="absolute inset-0 rounded-full border-4 border-white/30 w-32 h-32 animate-ping" />
        
        {/* Rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-t-white border-r-white/50 border-b-white/30 border-l-white/10 w-32 h-32 animate-spin" style={{ animationDuration: '2s' }} />
        
        {/* Inner circle with icon */}
        <div className="relative w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/40 shadow-[0_0_50px_rgba(255,255,255,0.5)]">
          <Sun className="h-16 w-16 text-white animate-pulse" />
        </div>
        
        {/* Floating sparkles */}
        <Sparkles className="absolute -top-8 -right-8 h-8 w-8 text-white animate-bounce" style={{ animationDelay: '0s' }} />
        <Zap className="absolute -bottom-8 -left-8 h-8 w-8 text-white animate-bounce" style={{ animationDelay: '0.3s' }} />
        <Sparkles className="absolute -top-8 -left-8 h-8 w-8 text-white animate-bounce" style={{ animationDelay: '0.6s' }} />
        
        {/* App name */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg tracking-wider">
            SolarVerify
          </h1>
          <p className="text-sm text-white/80 text-center mt-2 animate-pulse">
            AI-Powered Verification
          </p>
        </div>
      </div>
    </div>
  );
};
