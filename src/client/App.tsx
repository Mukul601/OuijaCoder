import React from 'react';
import { OuijaBoard } from './components/OuijaBoard';
import type { SummonRequest, SummonResponse } from '../shared/types';

/**
 * Main App component for OuijaCoder
 * 
 * Renders the header with spooky effects and the main OuijaBoard interface.
 * Handles communication with the backend /summon endpoint.
 */
export const App: React.FC = () => {
  /**
   * Handler for summoning a spirit
   * POSTs to /summon endpoint with spirit and prompt
   * 
   * @param spirit - The spirit to summon ("Ada", "Dennis", or "Grace")
   * @param prompt - The user's coding question
   * @returns Promise resolving to the spirit's response
   * @throws Error if the request fails or returns invalid data
   */
  const handleSummon = async (
    spirit: string,
    prompt: string
  ): Promise<SummonResponse> => {
    const requestBody: SummonRequest = {
      spirit,
      prompt,
    };

    try {
      const response = await fetch('/summon', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `Server error: ${response.status} ${response.statusText}`
        );
      }

      const data: SummonResponse = await response.json();

      // Validate response structure
      if (!data.text || !data.persona) {
        throw new Error('Invalid response format from server');
      }

      return data;
    } catch (error) {
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Unable to connect to server');
      }
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header with spooky effects */}
      <header className="relative py-8 text-center">
        <h1
          className="text-6xl font-serif font-bold text-amber-400
                   drop-shadow-[0_0_20px_rgba(251,191,36,0.8)]
                   animate-flicker"
          style={{
            textShadow: '0 0 10px rgba(251,191,36,0.8), 0 0 20px rgba(251,191,36,0.6), 0 0 30px rgba(251,191,36,0.4)',
          }}
        >
          OuijaCoder
        </h1>
        <p className="text-xl font-serif text-purple-400 mt-2 italic">
          Summon the spirits of programming past
        </p>
      </header>

      {/* Main Ouija Board Interface */}
      <main>
        <OuijaBoard
          spirits={['Ada', 'Dennis', 'Grace']}
          onSummon={handleSummon}
        />
      </main>
    </div>
  );
};

export default App;
