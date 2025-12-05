import React, { useState, useEffect, useRef } from 'react';
import { SpiritSelector } from './SpiritSelector';
import { Planchette, PlanchetteHandle } from './Planchette';
import type { SummonResponse } from '../../shared/types';

/**
 * Props for the OuijaBoard component
 */
export interface OuijaBoardProps {
  /** Array of available spirit names */
  spirits: string[];
  /** Callback to summon a spirit with a prompt */
  onSummon: (spirit: string, prompt: string) => Promise<SummonResponse>;
}

/**
 * OuijaBoard component - main interactive Ouija board interface
 * 
 * Provides a full-screen spooky interface for selecting spirits and asking questions.
 * Manages state for spirit selection, user prompts, responses, and animations.
 */
export const OuijaBoard: React.FC<OuijaBoardProps> = ({ spirits, onSummon }) => {
  const [selectedSpirit, setSelectedSpirit] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const [displayedResponse, setDisplayedResponse] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [planchettePosition, setPlanchettePosition] = useState({ x: 0, y: 0 });
  
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const responseContainerRef = useRef<HTMLDivElement>(null);
  const planchetteRef = useRef<PlanchetteHandle>(null);

  // Typing animation effect - 30ms per character
  useEffect(() => {
    if (response && displayedResponse.length < response.length) {
      typingIntervalRef.current = setTimeout(() => {
        setDisplayedResponse(response.slice(0, displayedResponse.length + 1));
      }, 30);
    } else if (response && displayedResponse.length === response.length) {
      // Animation complete
      setIsAnimating(false);
    }

    return () => {
      if (typingIntervalRef.current) {
        clearTimeout(typingIntervalRef.current);
      }
    };
  }, [response, displayedResponse]);

  // Planchette animation when response arrives - use new API
  useEffect(() => {
    if (response && isAnimating && planchetteRef.current) {
      // Generate positions for each character in the response
      const positions = response.split('').map((_, index) => ({
        x: Math.sin(index * 0.5) * 100 + Math.random() * 40 - 20,
        y: Math.cos(index * 0.3) * 80 + Math.random() * 40 - 20,
      }));

      // Animate planchette along the path
      planchetteRef.current.animateToTextPositions(positions);
    }
  }, [response, isAnimating]);

  const handleSummon = async () => {
    // Validate inputs
    if (!selectedSpirit) {
      setError('Please select a spirit first');
      return;
    }

    if (!prompt.trim()) {
      setError('Please enter a question');
      return;
    }

    // Clear previous state
    setError(null);
    setResponse('');
    setDisplayedResponse('');
    setIsLoading(true);
    setIsAnimating(true);
    setPlanchettePosition({ x: 0, y: 0 });

    try {
      const result = await onSummon(selectedSpirit, prompt);
      setResponse(result.text);
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      setIsAnimating(false);
      setError(
        err instanceof Error
          ? `Failed to summon spirit: ${err.message}`
          : 'Network error: Unable to reach the spirit realm'
      );
    }
  };

  const handleSkipAnimation = () => {
    if (response && displayedResponse.length < response.length) {
      setDisplayedResponse(response);
      setIsAnimating(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full bg-gradient-to-br from-purple-900 via-black to-purple-950 relative overflow-hidden"
      aria-label="Ouija Board Interface"
    >
      {/* Retro texture overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        {/* Spirit Selector */}
        <div className="mb-12">
          <h2 className="text-3xl font-serif text-amber-400 text-center mb-6 drop-shadow-lg">
            Choose Your Spirit Guide
          </h2>
          <SpiritSelector
            spirits={spirits}
            onSelect={setSelectedSpirit}
            selectedSpirit={selectedSpirit}
          />
        </div>

        {/* Question Input Section */}
        <div className="w-full max-w-2xl mb-8">
          <label
            htmlFor="question-input"
            className="block text-xl font-serif text-amber-400 mb-4 text-center"
          >
            Ask Your Question
          </label>
          <textarea
            id="question-input"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="What coding wisdom do you seek?"
            className="w-full p-4 bg-purple-950/50 border-2 border-purple-700 rounded-lg
                     text-purple-100 placeholder-purple-400 font-serif
                     focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/50
                     resize-none h-32"
            aria-label="Enter your coding question"
            disabled={isLoading}
          />
        </div>

        {/* Summon Button */}
        <button
          onClick={handleSummon}
          disabled={isLoading || !selectedSpirit || !prompt.trim()}
          className="px-8 py-4 bg-gradient-to-r from-purple-800 to-purple-900
                   border-2 border-amber-400 rounded-lg
                   text-amber-400 font-serif text-xl font-bold
                   hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-800
                   hover:shadow-lg hover:shadow-amber-500/50
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transition-all duration-300
                   focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-black"
          aria-label="Summon the selected spirit"
        >
          {isLoading ? 'Summoning...' : 'Summon Spirit'}
        </button>

        {/* Error Message */}
        {error && (
          <div
            className="mt-6 p-4 bg-red-900/50 border-2 border-red-500 rounded-lg
                     text-red-200 font-serif text-center max-w-2xl"
            role="alert"
            aria-live="assertive"
          >
            {error}
          </div>
        )}

        {/* Response Display */}
        {displayedResponse && (
          <div
            ref={responseContainerRef}
            className="mt-12 w-full max-w-3xl relative"
            onClick={handleSkipAnimation}
          >
            {/* Planchette */}
            <div className="relative h-64 mb-8">
              <Planchette 
                ref={planchetteRef}
                position={planchettePosition} 
                animating={isAnimating}
                onAnimationComplete={() => setIsAnimating(false)}
              />
            </div>

            {/* Response Text */}
            <div
              className="p-6 bg-purple-950/70 border-2 border-amber-400 rounded-lg
                       shadow-2xl shadow-amber-500/30"
            >
              <h3 className="text-2xl font-serif text-amber-400 mb-4 text-center">
                {selectedSpirit} Speaks:
              </h3>
              <p
                className="text-purple-100 font-serif text-lg leading-relaxed whitespace-pre-wrap"
                aria-live="polite"
                aria-atomic="false"
              >
                {displayedResponse}
              </p>
              {displayedResponse.length < response.length && (
                <span className="inline-block w-2 h-5 bg-amber-400 animate-pulse ml-1" aria-hidden="true" />
              )}
            </div>

            {displayedResponse.length < response.length && (
              <p className="text-center text-purple-400 text-sm mt-4 italic">
                Click anywhere to skip animation
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
