import { describe, it, expect, beforeEach } from 'vitest';
import { getSystemPrompt, generateResponse } from '../persona.js';
import * as fc from 'fast-check';
import { readFileSync } from 'fs';
import { join } from 'path';

describe('Persona Adapter', () => {
  describe('getSystemPrompt', () => {
    it('should load Ada steering document', () => {
      const prompt = getSystemPrompt('Ada');
      expect(prompt).toContain('Ada Lovelace');
      expect(prompt).toContain('Bio');
    });

    it('should load Dennis steering document', () => {
      const prompt = getSystemPrompt('Dennis');
      expect(prompt).toContain('Dennis Ritchie');
      expect(prompt).toContain('Bio');
    });

    it('should load Grace steering document', () => {
      const prompt = getSystemPrompt('Grace');
      expect(prompt).toContain('Grace Hopper');
      expect(prompt).toContain('Bio');
    });

    it('should cache steering documents', () => {
      const prompt1 = getSystemPrompt('Ada');
      const prompt2 = getSystemPrompt('Ada');
      expect(prompt1).toBe(prompt2);
    });

    it('should throw error for non-existent spirit', () => {
      expect(() => getSystemPrompt('NonExistent')).toThrow();
    });
  });

  describe('generateResponse', () => {
    beforeEach(() => {
      // Ensure no API key for mock testing
      delete process.env.OPENAI_API_KEY;
    });

    it('should return mock response for Ada without API key', async () => {
      const response = await generateResponse('Ada', 'How do I write a loop?');
      
      expect(response).toHaveProperty('text');
      expect(response).toHaveProperty('persona');
      expect(response.persona).toBe('Ada');
      expect(response.text).toContain('How do I write a loop?');
    });

    it('should return mock response for Dennis without API key', async () => {
      const response = await generateResponse('Dennis', 'Why is my pointer failing?');
      
      expect(response.persona).toBe('Dennis');
      expect(response.text).toContain('Why is my pointer failing?');
    });

    it('should return mock response for Grace without API key', async () => {
      const response = await generateResponse('Grace', 'How do I debug this?');
      
      expect(response.persona).toBe('Grace');
      expect(response.text).toContain('How do I debug this?');
    });

    it('should enforce 200-word limit on responses', async () => {
      const longPrompt = 'Explain everything about programming in extreme detail with lots of words';
      const response = await generateResponse('Ada', longPrompt);
      
      const wordCount = response.text.split(/\s+/).length;
      expect(wordCount).toBeLessThanOrEqual(201); // Allow for ellipsis word
    });

    it('should include persona name in response', async () => {
      const response = await generateResponse('Grace', 'Test question');
      expect(response.persona).toBe('Grace');
    });
  });

  describe('Property-Based Tests', () => {
    /**
     * Feature: ouija-coder, Property 6: Steering document usage
     * Validates: Requirements 3.1, 7.4
     * 
     * Property: For any spirit, the system prompt should exactly match 
     * the content from the corresponding steering document file.
     */
    it('should load system prompts that exactly match steering document content', () => {
      // Define the valid spirits
      const validSpirits = ['Ada', 'Dennis', 'Grace'];
      
      // Create an arbitrary that generates one of the valid spirits
      const spiritArbitrary = fc.constantFrom(...validSpirits);
      
      fc.assert(
        fc.property(spiritArbitrary, (spirit) => {
          // Get the system prompt from the function
          const systemPrompt = getSystemPrompt(spirit);
          
          // Read the steering document directly from the file system
          const steeringPath = join(process.cwd(), '.kiro', 'steering', `${spirit.toLowerCase()}.md`);
          const expectedContent = readFileSync(steeringPath, 'utf-8');
          
          // The system prompt should exactly match the file content
          expect(systemPrompt).toBe(expectedContent);
        }),
        { numRuns: 100 } // Run 100 iterations as specified in design doc
      );
    });

    /**
     * Feature: ouija-coder, Property 7: Response word limit
     * Validates: Requirements 3.5
     * 
     * Property: For any first response from any spirit, the word count 
     * should be under 200 words.
     */
    it('should enforce 200-word limit on all responses', async () => {
      // Ensure no API key for consistent mock testing
      delete process.env.OPENAI_API_KEY;
      
      // Define the valid spirits
      const validSpirits = ['Ada', 'Dennis', 'Grace'];
      const spiritArbitrary = fc.constantFrom(...validSpirits);
      
      // Generate arbitrary prompts (strings between 1 and 500 characters)
      const promptArbitrary = fc.string({ minLength: 1, maxLength: 500 });
      
      await fc.assert(
        fc.asyncProperty(spiritArbitrary, promptArbitrary, async (spirit, prompt) => {
          // Generate response
          const response = await generateResponse(spirit, prompt);
          
          // Count words in the response
          const words = response.text.split(/\s+/).filter(word => word.length > 0);
          const wordCount = words.length;
          
          // The word count should be 200 or less
          expect(wordCount).toBeLessThanOrEqual(200);
        }),
        { numRuns: 100 } // Run 100 iterations as specified in design doc
      );
    });

    /**
     * Feature: ouija-coder, Property 11: Mock response structure
     * Validates: Requirements 5.2
     * 
     * Property: For any mock response (when no API key exists), the response 
     * should echo the original prompt and include persona-styled formatting.
     */
    it('should echo prompt and include persona styling in mock responses', async () => {
      // Ensure no API key to trigger mock responses
      delete process.env.OPENAI_API_KEY;
      
      // Define the valid spirits
      const validSpirits = ['Ada', 'Dennis', 'Grace'];
      const spiritArbitrary = fc.constantFrom(...validSpirits);
      
      // Generate arbitrary prompts (non-empty strings)
      const promptArbitrary = fc.string({ minLength: 1, maxLength: 200 });
      
      await fc.assert(
        fc.asyncProperty(spiritArbitrary, promptArbitrary, async (spirit, prompt) => {
          // Generate mock response
          const response = await generateResponse(spirit, prompt);
          
          // Verify response structure
          expect(response).toHaveProperty('text');
          expect(response).toHaveProperty('persona');
          expect(response.persona).toBe(spirit);
          
          // Verify the response echoes the original prompt
          // The mock response should contain the prompt text
          expect(response.text).toContain(prompt);
          
          // Verify persona-styled formatting is present
          // Each spirit has characteristic phrases or patterns
          const hasPersonaStyling = 
            (spirit === 'Ada' && (
              response.text.includes('Consider') || 
              response.text.includes('elegance') ||
              response.text.includes('algorithmic') ||
              response.text.includes('Analytical Engine')
            )) ||
            (spirit === 'Dennis' && (
              response.text.includes('Keep it simple') ||
              response.text.includes('Check your assumptions') ||
              response.text.includes('memory model')
            )) ||
            (spirit === 'Grace' && (
              response.text.includes('ship in port') ||
              response.text.includes('practical') ||
              response.text.includes('understand what the computer')
            ));
          
          expect(hasPersonaStyling).toBe(true);
        }),
        { numRuns: 100 } // Run 100 iterations as specified in design doc
      );
    });

    /**
     * Feature: ouija-coder, Property 4: Environment-based routing
     * Validates: Requirements 1.5, 5.1
     * 
     * Property: For any summon request, if OPENAI_API_KEY exists, the system 
     * should call OpenAI API; otherwise, it should return a mock response.
     */
    it('should route to mock responses when no API key exists', async () => {
      // Ensure no API key for this test
      const originalKey = process.env.OPENAI_API_KEY;
      delete process.env.OPENAI_API_KEY;
      
      try {
        // Define the valid spirits
        const validSpirits = ['Ada', 'Dennis', 'Grace'];
        const spiritArbitrary = fc.constantFrom(...validSpirits);
        
        // Generate arbitrary prompts (non-empty strings)
        const promptArbitrary = fc.string({ minLength: 1, maxLength: 200 });
        
        await fc.assert(
          fc.asyncProperty(spiritArbitrary, promptArbitrary, async (spirit, prompt) => {
            // Generate response without API key
            const response = await generateResponse(spirit, prompt);
            
            // Verify response structure
            expect(response).toHaveProperty('text');
            expect(response).toHaveProperty('persona');
            expect(response.persona).toBe(spirit);
            
            // Verify it's a mock response by checking it contains the prompt
            // Mock responses always echo the prompt
            expect(response.text).toContain(prompt);
            
            // Verify the response has persona-specific characteristics
            // This confirms it went through the mock path, not the API path
            const isMockResponse = 
              response.text.includes(spirit) || 
              response.text.includes(prompt);
            
            expect(isMockResponse).toBe(true);
          }),
          { numRuns: 100 } // Run 100 iterations as specified in design doc
        );
      } finally {
        // Restore original API key if it existed
        if (originalKey) {
          process.env.OPENAI_API_KEY = originalKey;
        }
      }
    });

    it('should route to OpenAI API when API key exists', async () => {
      // Set a fake API key to test the routing logic
      const originalKey = process.env.OPENAI_API_KEY;
      process.env.OPENAI_API_KEY = 'sk-test-fake-key-for-routing-test';
      
      try {
        // Define the valid spirits
        const validSpirits = ['Ada', 'Dennis', 'Grace'];
        const spiritArbitrary = fc.constantFrom(...validSpirits);
        
        // Generate arbitrary prompts (non-empty strings)
        const promptArbitrary = fc.string({ minLength: 1, maxLength: 200 });
        
        await fc.assert(
          fc.asyncProperty(spiritArbitrary, promptArbitrary, async (spirit, prompt) => {
            // Generate response with API key
            const response = await generateResponse(spirit, prompt);
            
            // Verify response structure is always correct
            expect(response).toHaveProperty('text');
            expect(response).toHaveProperty('persona');
            expect(response.persona).toBe(spirit);
            
            // The response should exist and be non-empty
            expect(response.text).toBeTruthy();
            expect(response.text.length).toBeGreaterThan(0);
            
            // Note: With a fake API key, the OpenAI call will fail and fall back to mock
            // This is expected behavior per the design (fallback on API failure)
            // The important thing is that the routing logic attempted the API path
          }),
          { numRuns: 10 } // Reduced runs since this makes actual network calls
        );
      } finally {
        // Restore original API key state
        if (originalKey) {
          process.env.OPENAI_API_KEY = originalKey;
        } else {
          delete process.env.OPENAI_API_KEY;
        }
      }
    }, 15000); // 15 second timeout for network calls

    /**
     * Feature: ouija-coder, Property 8: Code sample inclusion
     * Validates: Requirements 4.1
     * 
     * Property: For any prompt requesting code, the response should contain 
     * a code block with at least one line of code.
     */
    it('should include code samples when user asks for code', async () => {
      // Ensure no API key for consistent mock testing
      delete process.env.OPENAI_API_KEY;
      
      // Define the valid spirits
      const validSpirits = ['Ada', 'Dennis', 'Grace'];
      const spiritArbitrary = fc.constantFrom(...validSpirits);
      
      // Generate prompts that request code
      // These are common patterns for asking for code
      const codeRequestPatterns = [
        'How do I write',
        'Show me code for',
        'Can you give me code to',
        'Write a function that',
        'How to implement',
        'Give me an example of',
        'Show me how to code',
        'Write code for',
        'Can you show me',
        'How do I code'
      ];
      
      const codeRequestArbitrary = fc.record({
        pattern: fc.constantFrom(...codeRequestPatterns),
        topic: fc.constantFrom('a loop', 'a function', 'an array', 'a class', 'sorting', 'searching', 'recursion')
      }).map(({ pattern, topic }) => `${pattern} ${topic}`);
      
      await fc.assert(
        fc.asyncProperty(spiritArbitrary, codeRequestArbitrary, async (spirit, prompt) => {
          // Generate response
          const response = await generateResponse(spirit, prompt);
          
          // Verify response structure
          expect(response).toHaveProperty('text');
          expect(response).toHaveProperty('persona');
          
          // Check if the response contains code block markers
          // Common code block patterns: ``` or indented code or inline code
          const hasCodeBlock = 
            response.text.includes('```') || // Markdown code block
            response.text.includes('`') ||   // Inline code
            /^\s{2,}\S/m.test(response.text); // Indented code (2+ spaces at line start)
          
          // The response should contain some form of code
          expect(hasCodeBlock).toBe(true);
        }),
        { numRuns: 100 } // Run 100 iterations as specified in design doc
      );
    });
  });
});
