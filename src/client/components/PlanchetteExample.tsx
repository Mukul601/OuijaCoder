import React, { useRef } from 'react';
import { Planchette, PlanchetteHandle, Position } from './Planchette';

/**
 * Example component demonstrating the enhanced Planchette API
 * 
 * This shows how to:
 * 1. Use the ref to access Planchette methods
 * 2. Animate along a custom path
 * 3. Handle animation completion
 */
export const PlanchetteExample: React.FC = () => {
  const planchetteRef = useRef<PlanchetteHandle>(null);
  const [isAnimating, setIsAnimating] = React.useState(false);

  // Example: Animate in a circle
  const animateCircle = async () => {
    if (!planchetteRef.current) return;
    
    setIsAnimating(true);
    const positions: Position[] = [];
    const steps = 20;
    const radius = 150;

    for (let i = 0; i < steps; i++) {
      const angle = (i / steps) * Math.PI * 2;
      positions.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      });
    }

    await planchetteRef.current.animateToTextPositions(positions);
    setIsAnimating(false);
  };

  // Example: Animate spelling out "HELLO"
  const animateText = async () => {
    if (!planchetteRef.current) return;
    
    setIsAnimating(true);
    // Simulate positions for each letter
    const positions: Position[] = [
      { x: -100, y: -50 }, // H
      { x: -50, y: -50 },  // E
      { x: 0, y: -50 },    // L
      { x: 50, y: -50 },   // L
      { x: 100, y: -50 },  // O
    ];

    await planchetteRef.current.animateToTextPositions(positions);
    setIsAnimating(false);
  };

  // Example: Stop animation
  const stopAnimation = () => {
    if (planchetteRef.current) {
      planchetteRef.current.stopAnimation();
      setIsAnimating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-black flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-serif text-amber-400 mb-8">
        Enhanced Planchette Demo
      </h1>

      {/* Animation area */}
      <div className="relative w-full max-w-2xl h-96 bg-purple-950/30 border-2 border-purple-700 rounded-lg mb-8">
        <Planchette
          ref={planchetteRef}
          position={{ x: 0, y: 0 }}
          animating={isAnimating}
          onAnimationComplete={() => {
            console.log('Animation completed!');
            setIsAnimating(false);
          }}
        />
      </div>

      {/* Controls */}
      <div className="flex gap-4 flex-wrap justify-center">
        <button
          onClick={animateCircle}
          disabled={isAnimating}
          className="px-6 py-3 bg-purple-800 border-2 border-amber-400 rounded-lg
                   text-amber-400 font-serif hover:bg-purple-700
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transition-all duration-300"
        >
          Animate Circle
        </button>

        <button
          onClick={animateText}
          disabled={isAnimating}
          className="px-6 py-3 bg-purple-800 border-2 border-amber-400 rounded-lg
                   text-amber-400 font-serif hover:bg-purple-700
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transition-all duration-300"
        >
          Spell "HELLO"
        </button>

        <button
          onClick={stopAnimation}
          disabled={!isAnimating}
          className="px-6 py-3 bg-red-800 border-2 border-red-400 rounded-lg
                   text-red-400 font-serif hover:bg-red-700
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transition-all duration-300"
        >
          Stop Animation
        </button>
      </div>

      {/* API Documentation */}
      <div className="mt-12 max-w-3xl bg-purple-950/50 border-2 border-purple-700 rounded-lg p-6">
        <h2 className="text-2xl font-serif text-amber-400 mb-4">API Reference</h2>
        
        <div className="space-y-4 text-purple-100 font-mono text-sm">
          <div>
            <h3 className="text-amber-300 font-bold mb-2">animateToTextPositions(positions)</h3>
            <p className="mb-2">Animates the planchette along a path of positions.</p>
            <pre className="bg-black/50 p-3 rounded overflow-x-auto">
{`const positions = [
  { x: 0, y: 0 },
  { x: 100, y: 50 },
  { x: 200, y: 100 }
];
await planchetteRef.current.animateToTextPositions(positions);`}
            </pre>
          </div>

          <div>
            <h3 className="text-amber-300 font-bold mb-2">stopAnimation()</h3>
            <p className="mb-2">Immediately stops any ongoing animation.</p>
            <pre className="bg-black/50 p-3 rounded overflow-x-auto">
{`planchetteRef.current.stopAnimation();`}
            </pre>
          </div>

          <div>
            <h3 className="text-amber-300 font-bold mb-2">Props</h3>
            <ul className="list-disc list-inside space-y-1">
              <li><code>position</code>: Current position (x, y)</li>
              <li><code>animating</code>: Whether planchette is animating</li>
              <li><code>onAnimationComplete</code>: Callback when animation finishes</li>
            </ul>
          </div>

          <div>
            <h3 className="text-amber-300 font-bold mb-2">Features</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Smooth path-following via requestAnimationFrame</li>
              <li>Per-character sound effects (30ms beep)</li>
              <li>Accessible labels and keyboard handlers (ESC to stop)</li>
              <li>Hardware-accelerated transforms</li>
              <li>Reduced motion support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
