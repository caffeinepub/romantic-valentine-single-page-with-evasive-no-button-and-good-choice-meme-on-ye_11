import { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';

export default function App() {
  const [answered, setAnswered] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonRepositioned, setIsNoButtonRepositioned] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Function to move the "No" button to a random position
  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries (keeping button fully visible)
    const maxX = container.width - button.width - 40;
    const maxY = container.height - button.height - 40;

    // Generate random position
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoButtonPosition({ x: newX, y: newY });
    setIsNoButtonRepositioned(true);
  };

  // Handle hover for desktop
  const handleNoHover = () => {
    moveNoButton();
  };

  // Handle touch/pointer start for mobile/iPad
  const handleNoPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    moveNoButton();
  };

  // Handle Yes click
  const handleYesClick = () => {
    setAnswered(true);
  };

  // Reset No button position when component mounts
  useEffect(() => {
    setIsNoButtonRepositioned(false);
  }, []);

  if (answered) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 hearts-bg">
        <div className="text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <Heart className="w-24 h-24 mx-auto text-romantic-pink animate-pulse" fill="currentColor" />
            <h1 className="text-5xl md:text-7xl font-bold text-romantic-pink">
              Good choice
            </h1>
          </div>
          <div className="max-w-2xl mx-auto">
            <img
              src="/assets/generated/good-choice-meme.dim_800x800.png"
              alt="Good choice meme"
              className="w-full h-auto rounded-3xl shadow-2xl border-4 border-romantic-pink"
            />
          </div>
          <div className="flex items-center justify-center gap-2 text-romantic-pink/80">
            <Heart className="w-5 h-5" fill="currentColor" />
            <Heart className="w-6 h-6" fill="currentColor" />
            <Heart className="w-5 h-5" fill="currentColor" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 hearts-bg">
      <div className="text-center space-y-12 max-w-3xl mx-auto">
        <div className="space-y-6 animate-fade-in">
          <Heart className="w-20 h-20 mx-auto text-romantic-pink animate-pulse" fill="currentColor" />
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-romantic-dark leading-tight">
            Will you be my Valentine?
          </h1>
          <div className="flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 text-romantic-pink" fill="currentColor" />
            <Heart className="w-5 h-5 text-romantic-pink" fill="currentColor" />
            <Heart className="w-4 h-4 text-romantic-pink" fill="currentColor" />
          </div>
        </div>

        <div
          ref={containerRef}
          className="relative min-h-[200px] flex items-center justify-center gap-6 flex-wrap"
        >
          {/* Yes Button - Always stable */}
          <button
            onClick={handleYesClick}
            className="px-12 py-6 text-2xl md:text-3xl font-bold text-white bg-romantic-pink rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 border-4 border-white active:scale-105"
          >
            Yes! 💕
          </button>

          {/* No Button - Evasive */}
          <button
            ref={noButtonRef}
            onMouseEnter={handleNoHover}
            onPointerDown={handleNoPointerDown}
            onTouchStart={(e) => {
              e.preventDefault();
              moveNoButton();
            }}
            style={
              isNoButtonRepositioned
                ? {
                    position: 'absolute',
                    left: `${noButtonPosition.x}px`,
                    top: `${noButtonPosition.y}px`,
                    transition: 'all 0.3s ease-out',
                  }
                : {}
            }
            className="px-12 py-6 text-2xl md:text-3xl font-bold text-romantic-dark bg-white rounded-full shadow-xl hover:shadow-2xl border-4 border-romantic-pink cursor-pointer touch-none"
          >
            No
          </button>
        </div>

        <p className="text-romantic-dark/60 text-lg md:text-xl italic">
          Choose wisely... 💖
        </p>
      </div>

      <footer className="fixed bottom-4 left-0 right-0 text-center text-sm text-romantic-dark/50">
        <p>
          Built with <Heart className="inline w-4 h-4 text-romantic-pink" fill="currentColor" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-romantic-pink transition-colors"
          >
            caffeine.ai
          </a>
        </p>
        <p className="mt-1">© {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
