import express, { Request, Response } from 'express';
import cors from 'cors';
import { generateResponse } from './persona.js';
import type { SummonRequest, SummonResponse } from '../shared/types.js';

const app = express();
const PORT = 3000;

// Enable CORS for frontend origin
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

// Parse JSON request bodies
app.use(express.json());

/**
 * POST /summon endpoint
 * Summons a programming spirit to answer a coding question
 */
app.post('/summon', async (req: Request, res: Response) => {
  try {
    const { spirit, prompt } = req.body as Partial<SummonRequest>;

    // Validate required fields
    if (!spirit || typeof spirit !== 'string') {
      res.status(400).json({
        error: 'Missing or invalid required field: spirit'
      });
      return;
    }

    if (!prompt || typeof prompt !== 'string') {
      res.status(400).json({
        error: 'Missing or invalid required field: prompt'
      });
      return;
    }

    // Validate spirit is one of the allowed values
    const validSpirits = ['Ada', 'Dennis', 'Grace'];
    if (!validSpirits.includes(spirit)) {
      res.status(400).json({
        error: `Invalid spirit. Must be one of: ${validSpirits.join(', ')}`
      });
      return;
    }

    // Validate prompt is not empty after trimming
    if (prompt.trim().length === 0) {
      res.status(400).json({
        error: 'Prompt cannot be empty'
      });
      return;
    }

    // Validate prompt length (max 1000 characters as per design doc)
    if (prompt.length > 1000) {
      res.status(400).json({
        error: 'Prompt exceeds maximum length of 1000 characters'
      });
      return;
    }

    // Call persona adapter to generate response
    const response: SummonResponse = await generateResponse(spirit, prompt);

    // Return successful response
    res.status(200).json(response);
  } catch (error) {
    console.error('Error in /summon endpoint:', error);
    
    // Handle persona adapter failures
    res.status(500).json({
      error: 'Failed to generate response from spirit',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🔮 OuijaCoder server running on http://localhost:${PORT}`);
  console.log(`📡 Ready to summon spirits...`);
});

export default app;
