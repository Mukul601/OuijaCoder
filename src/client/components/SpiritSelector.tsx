import React, { useEffect, useRef, useState } from 'react';

/**
 * Props for the SpiritSelector component
 */
export interface SpiritSelectorProps {
  /** Array of available spirit names */
  spirits: string[];
  /** Callback when a spirit is selected */
  onSelect: (spirit: string) => void;
  /** Currently selected spirit name, or null if none selected */
  selectedSpirit: string | null;
}

/**
 * Configuration for each spirit including bio and icon
 */
interface SpiritInfo {
  name: string;
  displayName: string;
  bio: string;
  icon: string;
}

/**
 * Spirit configurations with bios extracted from steering documents
 */
const SPIRIT_CONFIGS: Record<string, SpiritInfo> = {
  Ada: {
    name: 'Ada',
    displayName: 'Ada Lovelace',
    bio: 'English mathematician and writer, regarded as the first computer programmer. Known for her work on the Analytical Engine and visionary ideas about computation beyond pure calculation.',
    icon: '🎩',
  },
  Dennis: {
    name: 'Dennis',
    displayName: 'Dennis Ritchie',
    bio: 'American computer scientist who created the C programming language and co-created Unix. Known for pragmatic approach, elegant simplicity, and building tools that work.',
    icon: '⚙️',
  },
  Grace: {
    name: 'Grace',
    displayName: 'Grace Hopper',
    bio: 'American computer scientist and Navy rear admiral. Pioneer in programming who invented one of the first linkers and led to the development of COBOL. Famous for practical problem-solving.',
    icon: '⚓',
  },
};

/**
 * SpiritSelector component - displays spirit cards with keyboard navigation
 * 
 * Allows users to select a programming spirit using mouse clicks or keyboard navigation.
 * Supports left/right arrow keys for navigation and Enter to confirm selection.
 */
export const SpiritSelector: React.FC<SpiritSelectorProps> = ({
  spirits,
  onSelect,
  selectedSpirit,
}) => {
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!containerRef.current?.contains(document.activeElement)) {
        return;
      }

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : spirits.length - 1));
          break;
        case 'ArrowRight':
          event.preventDefault();
          setFocusedIndex((prev) => (prev < spirits.length - 1 ? prev + 1 : 0));
          break;
        case 'Enter':
          event.preventDefault();
          if (spirits[focusedIndex]) {
            onSelect(spirits[focusedIndex]);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedIndex, spirits, onSelect]);

  // Focus the card when focusedIndex changes
  useEffect(() => {
    cardRefs.current[focusedIndex]?.focus();
  }, [focusedIndex]);

  const handleCardClick = (spirit: string, index: number) => {
    setFocusedIndex(index);
    onSelect(spirit);
  };

  return (
    <div
      ref={containerRef}
      className="flex gap-6 justify-center items-stretch"
      role="radiogroup"
      aria-label="Select a programming spirit"
    >
      {spirits.map((spirit, index) => {
        const config = SPIRIT_CONFIGS[spirit];
        if (!config) return null;

        const isSelected = selectedSpirit === spirit;
        const isFocused = focusedIndex === index;

        return (
          <button
            key={spirit}
            ref={(el) => (cardRefs.current[index] = el)}
            onClick={() => handleCardClick(spirit, index)}
            className={`
              flex flex-col items-center p-6 rounded-lg
              border-2 transition-all duration-300
              min-w-[200px] max-w-[250px]
              ${
                isSelected
                  ? 'border-amber-400 bg-purple-900/50 shadow-lg shadow-amber-500/50'
                  : 'border-purple-700 bg-purple-950/30 hover:border-purple-500'
              }
              ${
                isFocused
                  ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-black'
                  : ''
              }
              focus:outline-none
            `}
            role="radio"
            aria-checked={isSelected}
            aria-label={`Select ${config.displayName}`}
            tabIndex={isFocused ? 0 : -1}
          >
            {/* Icon */}
            <div className="text-6xl mb-4" aria-hidden="true">
              {config.icon}
            </div>

            {/* Display Name */}
            <h3 className="text-xl font-serif text-amber-400 mb-2">
              {config.displayName}
            </h3>

            {/* Bio */}
            <p className="text-sm text-purple-200 text-center leading-relaxed">
              {config.bio}
            </p>

            {/* Selected indicator */}
            {isSelected && (
              <div className="mt-4 text-amber-400 text-sm font-semibold">
                ✓ Selected
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};
