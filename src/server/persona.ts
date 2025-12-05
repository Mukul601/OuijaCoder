import { readFileSync } from 'fs';
import { join } from 'path';
import OpenAI from 'openai';
import type { SummonResponse } from '../shared/types.js';

// Cache for steering documents to avoid repeated file reads
const steeringCache = new Map<string, string>();

/**
 * Get the system prompt for a given spirit by reading its steering document
 * @param spirit - The spirit name ("Ada", "Dennis", or "Grace")
 * @returns The complete steering document content as system prompt
 */
export function getSystemPrompt(spirit: string): string {
  // Check cache first
  if (steeringCache.has(spirit)) {
    return steeringCache.get(spirit)!;
  }

  // Read steering document from .kiro/steering/
  const steeringPath = join(process.cwd(), '.kiro', 'steering', `${spirit.toLowerCase()}.md`);
  
  try {
    const content = readFileSync(steeringPath, 'utf-8');
    steeringCache.set(spirit, content);
    return content;
  } catch (error) {
    throw new Error(`Failed to load steering document for ${spirit}: ${error}`);
  }
}

/**
 * Generate a mock response when no OpenAI API key is available
 * @param spirit - The spirit name
 * @param prompt - The user's prompt
 * @returns A mock response with persona styling
 */
function generateMockResponse(spirit: string, prompt: string): string {
  // Check if the prompt is asking for code
  const codeKeywords = ['write', 'code', 'show', 'example', 'implement', 'function', 'how do i', 'how to'];
  const isCodeRequest = codeKeywords.some(keyword => prompt.toLowerCase().includes(keyword));
  
  const responses: Record<string, string> = {
    Ada: `Consider the elegance of your inquiry, dear programmer. You ask: "${prompt}". 
The solution lies in understanding the algorithmic foundation. Break the problem into its constituent parts, 
examine the loop structures, and ensure your iteration proceeds with mathematical precision. 
${isCodeRequest ? `\n\`\`\`\nfor (let i = 0; i < n; i++) {\n  sum += array[i];\n}\n\`\`\`` : ''}
The Analytical Engine would approach this systematically—so too should your modern computation.`,
    
    Dennis: `${spirit}: I hear your question about "${prompt}". 
Keep it simple. Check your assumptions first—the computer does exactly what you tell it, not what you mean. 
${isCodeRequest ? `\n\`\`\`c\nchar *ptr = malloc(size);\nif (!ptr) return NULL;\n\`\`\`` : ''}
Look at the memory model, verify your pointers if applicable, and make sure you're not overthinking it. 
Most bugs are simple mistakes hiding in plain sight.`,
    
    Grace: `A ship in port is safe, but that's not what ships are built for. You're asking about "${prompt}". 
Here's the practical approach: understand what the computer is actually doing, not what you think it's doing. 
${isCodeRequest ? `\n\`\`\`\nif (condition) {\n  console.log("Debug: reached this point");\n}\n\`\`\`` : ''}
Add some logging, test with simple inputs first, then build up complexity. 
Break it into smaller pieces and tackle each one. The answer will reveal itself through action.`
  };

  return responses[spirit] || `${spirit}: I hear your question about "${prompt}". Let me help you think through this systematically.`;
}

/**
 * Enforce 200-word limit on response text
 * @param text - The response text to limit
 * @returns Text truncated to 200 words if necessary
 */
function enforceWordLimit(text: string): string {
  const words = text.split(/\s+/);
  if (words.length <= 200) {
    return text;
  }
  
  return words.slice(0, 200).join(' ') + '...';
}

/**
 * Generate a response from a programming spirit
 * @param spirit - The spirit name ("Ada", "Dennis", or "Grace")
 * @param prompt - The user's coding question
 * @returns Promise resolving to SummonResponse
 */
export async function generateResponse(spirit: string, prompt: string): Promise<SummonResponse> {
  const apiKey = process.env.OPENAI_API_KEY;
  
  // If no API key, return mock response
  if (!apiKey) {
    const mockText = generateMockResponse(spirit, prompt);
    return {
      text: enforceWordLimit(mockText),
      persona: spirit
    };
  }

  // Use OpenAI API
  try {
    const openai = new OpenAI({ apiKey });
    const systemPrompt = getSystemPrompt(spirit);
    
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      max_tokens: 500,
      temperature: 0.7
    });

    const responseText = completion.choices[0]?.message?.content || 'I cannot respond at this time.';
    
    return {
      text: enforceWordLimit(responseText),
      persona: spirit
    };
  } catch (error) {
    console.error('OpenAI API error, falling back to mock response:', error);
    // Fallback to mock response on API failure
    const mockText = generateMockResponse(spirit, prompt);
    return {
      text: enforceWordLimit(mockText),
      persona: spirit
    };
  }
}
