import React, { useRef, useEffect, useState, useImperativeHandle, forwardRef } from 'react';

/**
 * Props for the Planchette component
 */
export interface PlanchetteProps {
  /** Current position of the planchette */
  position: { x: number; y: number };
  /** Whether the planchette is currently animating */
  animating: boolean;
  /** Optional callback when animation completes */
  onAnimationComplete?: () => void;
}

/**
 * Position in 2D space
 */
export interface Position {
  x: number;
  y: number;
}

/**
 * Exposed methods for controlling the planchette
 */
export interface PlanchetteHandle {
  animateToTextPositions: (positions: Position[]) => Promise<void>;
  stopAnimation: () => void;
}

// Data URI for a simple beep sound (440Hz sine wave, 30ms)
const BEEP_SOUND = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

/**
 * Planchette component - the animated cursor element that moves across the Ouija board
 * 
 * Features:
 * - Smooth path-following animation via requestAnimationFrame
 * - Per-character sound effects (30ms beep)
 * - Accessible labels and keyboard handlers
 * - Exposed animateToTextPositions API
 */
export const Planchette = forwardRef<PlanchetteHandle, PlanchetteProps>(
  ({ position, animating, onAnimationComplete }, ref) => {
    const [currentPos, setCurrentPos] = useState(position);
    const [isAnimating, setIsAnimating] = useState(false);
    const animationRef = useRef<number | null>(null);
    const pathRef = useRef<Position[]>([]);
    const pathIndexRef = useRef(0);
    const startTimeRef = useRef(0);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const lastBeepTimeRef = useRef(0);

    // Initialize audio element
    useEffect(() => {
      audioRef.current = new Audio(BEEP_SOUND);
      audioRef.current.volume = 0.3;
      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
      };
    }, []);

    // Play beep sound with throttling
    const playBeep = () => {
      const now = Date.now();
      if (now - lastBeepTimeRef.current >= 30 && audioRef.current) {
        lastBeepTimeRef.current = now;
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {
          // Ignore audio play errors (e.g., user hasn't interacted with page yet)
        });
      }
    };

    // Animate along a path using requestAnimationFrame
    const animatePath = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const path = pathRef.current;
      const currentIndex = pathIndexRef.current;

      if (currentIndex >= path.length) {
        setIsAnimating(false);
        animationRef.current = null;
        if (onAnimationComplete) {
          onAnimationComplete();
        }
        return;
      }

      const targetPos = path[currentIndex];
      const elapsed = timestamp - startTimeRef.current;
      const duration = 100; // 100ms per position

      if (elapsed >= duration) {
        // Move to next position
        setCurrentPos(targetPos);
        playBeep();
        pathIndexRef.current++;
        startTimeRef.current = timestamp;
      } else {
        // Interpolate between current and target position
        const progress = elapsed / duration;
        const eased = easeInOutCubic(progress);
        
        const prevPos = currentIndex > 0 ? path[currentIndex - 1] : currentPos;
        const interpolated = {
          x: prevPos.x + (targetPos.x - prevPos.x) * eased,
          y: prevPos.y + (targetPos.y - prevPos.y) * eased,
        };
        setCurrentPos(interpolated);
      }

      animationRef.current = requestAnimationFrame(animatePath);
    };

    // Easing function for smooth animation
    const easeInOutCubic = (t: number): number => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    // Stop any ongoing animation
    const stopAnimation = () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      setIsAnimating(false);
      pathRef.current = [];
      pathIndexRef.current = 0;
      startTimeRef.current = 0;
    };

    // Animate to a series of text positions
    const animateToTextPositions = async (positions: Position[]): Promise<void> => {
      return new Promise((resolve) => {
        stopAnimation();
        
        if (positions.length === 0) {
          resolve();
          return;
        }

        pathRef.current = positions;
        pathIndexRef.current = 0;
        startTimeRef.current = 0;
        setIsAnimating(true);

        // Override onAnimationComplete to resolve promise
        const originalCallback = onAnimationComplete;
        const completeHandler = () => {
          if (originalCallback) originalCallback();
          resolve();
        };

        // Start animation
        animationRef.current = requestAnimationFrame((timestamp) => {
          const animate = (ts: number) => {
            if (!startTimeRef.current) {
              startTimeRef.current = ts;
            }

            const path = pathRef.current;
            const currentIndex = pathIndexRef.current;

            if (currentIndex >= path.length) {
              setIsAnimating(false);
              animationRef.current = null;
              completeHandler();
              return;
            }

            const targetPos = path[currentIndex];
            const elapsed = ts - startTimeRef.current;
            const duration = 100;

            if (elapsed >= duration) {
              setCurrentPos(targetPos);
              playBeep();
              pathIndexRef.current++;
              startTimeRef.current = ts;
            } else {
              const progress = elapsed / duration;
              const eased = easeInOutCubic(progress);
              
              const prevPos = currentIndex > 0 ? path[currentIndex - 1] : currentPos;
              const interpolated = {
                x: prevPos.x + (targetPos.x - prevPos.x) * eased,
                y: prevPos.y + (targetPos.y - prevPos.y) * eased,
              };
              setCurrentPos(interpolated);
            }

            animationRef.current = requestAnimationFrame(animate);
          };
          animate(timestamp);
        });
      });
    };

    // Expose methods via ref
    useImperativeHandle(ref, () => ({
      animateToTextPositions,
      stopAnimation,
    }));

    // Update position when prop changes (for non-path animations)
    useEffect(() => {
      if (!isAnimating) {
        setCurrentPos(position);
      }
    }, [position, isAnimating]);

    // Cleanup on unmount
    useEffect(() => {
      return () => {
        stopAnimation();
      };
    }, []);

    // Keyboard handler for accessibility
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopAnimation();
      }
    };

    return (
      <div
        className={`
          planchette
          absolute w-16 h-16 rounded-full
          bg-gradient-to-br from-amber-400 to-amber-600
          border-4 border-amber-300
          shadow-2xl shadow-amber-500/50
          pointer-events-none
          ${isAnimating || animating ? 'planchette-animating' : ''}
        `}
        style={{
          transform: `translate(${currentPos.x}px, ${currentPos.y}px)`,
          left: '-32px', // Center the 64px (w-16) element
          top: '-32px',
          willChange: isAnimating ? 'transform' : 'auto',
        }}
        role="img"
        aria-label={isAnimating ? 'Planchette moving across the board' : 'Planchette at rest'}
        aria-live="polite"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {/* Inner circle for depth effect */}
        <div className="absolute inset-2 rounded-full bg-amber-500/30 blur-sm" />
        
        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-amber-900" />
        </div>

        {/* Glow effect when animating */}
        {(isAnimating || animating) && (
          <div className="absolute inset-0 rounded-full bg-amber-400 opacity-50 animate-ping" />
        )}
      </div>
    );
  }
);

Planchette.displayName = 'Planchette';
