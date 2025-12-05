# OuijaCoder Design Document

## Overview

OuijaCoder is a full-stack TypeScript application that provides an interactive Ouija board interface for summoning programming personas. The architecture separates concerns into a React frontend (Vite), Express backend, and persona adaptation layer. The system supports both OpenAI-powered responses and mock responses for development without API keys.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────┐
│         React Frontend              │
│  (Vite + TypeScript + Tailwind)     │
│                                     │
│  ┌──────────┐  ┌─────────────┐    │
│  │  Ouija   │  │  Planchette │    │
│  │  Board   │  │  Animation  │    │
│  └──────────┘  └─────────────┘    │
│  ┌──────────────────────────┐     │
│  │   Spirit Selector        │     │
│  └──────────────────────────┘     │
└─────────────────────────────────────┘
              │
              │ HTTP POST /summon
              │ {spirit, prompt}
              ▼
┌─────────────────────────────────────┐
│       Express Backend               │
│     (Node + TypeScript)             │
│                                     │
│  ┌──────────────────────────┐     │
│  │   /summon Endpoint       │     │
│  └──────────────────────────┘     │
│              │                      │
│              ▼                      │
│  ┌──────────────────────────┐     │
│  │   Persona Adapter        │     │
│  │  (reads .kiro/steering)  │     │
│  └──────────────────────────┘     │
│              │                      │
│     ┌────────┴────────┐           │
│     ▼                 ▼            │
│  OpenAI API      Mock Response     │
└─────────────────────────────────────┘
```

### Technology Stack

- **Frontend**: React 18, Vite 5, TypeScript 5, Tailwind CSS
- **Backend**: Express 4, Node 18+, TypeScript 5
- **API**: OpenAI API (gpt-4o-mini/gpt-4o) - optional
- **Build**: Vite for frontend bundling, tsc for backend compilation
- **Deployment**: Vercel (static frontend + serverless functions)
- **Testing**: Vitest for unit tests, property-based testing with fast-check

## Components and Interfaces

### Frontend Components

#### OuijaBoard Component
```typescript
interface OuijaBoardProps {
  spirits: string[];
  onSummon: (spirit: string, prompt: string) => Promise<SummonResponse>;
}
```

Responsibilities:
- Render full-screen board with retro texture background
- Manage input state for user questions
- Coordinate SpiritSelector and Planchette components
- Handle summon button click and API communication
- Trigger typing animation for responses

#### Planchette Component
```typescript
interface PlanchetteProps {
  position: { x: number; y: number };
  animating: boolean;
}
```

Responsibilities:
- Render circular cursor element
- Animate smoothly between coordinates using CSS transforms
- Support path-based animation (array of coordinates)
- Use requestAnimationFrame for smooth 60fps movement

#### SpiritSelector Component
```typescript
interface SpiritSelectorProps {
  spirits: string[];
  onSelect: (spirit: string) => void;
  selectedSpirit: string | null;
}
```

Responsibilities:
- Render spirit cards with icons and bios
- Support keyboard navigation (left/right arrows, Enter to select)
- Highlight selected spirit
- Load bio content from steering documents

### Backend Components

#### Express Server
```typescript
app.post('/summon', async (req, res) => {
  // Validate request
  // Call persona adapter
  // Return response
});
```

Responsibilities:
- Validate SummonRequest body
- Enable CORS for frontend
- Route to persona adapter
- Handle errors gracefully

#### Persona Adapter
```typescript
interface PersonaAdapter {
  getSystemPrompt(spirit: string): string;
  generateResponse(spirit: string, prompt: string): Promise<SummonResponse>;
}
```

Responsibilities:
- Read steering documents from .kiro/steering/
- Build system prompts verbatim from steering docs
- Call OpenAI API if OPENAI_API_KEY exists
- Return mock responses otherwise
- Enforce 200-word limit on first responses
- Tag responses with persona name

## Data Models

### SummonRequest
```typescript
interface SummonRequest {
  spirit: string;  // "Ada" | "Dennis" | "Grace"
  prompt: string;  // User's coding question
}
```

### SummonResponse
```typescript
interface SummonResponse {
  text: string;     // The response text
  persona: string;  // Spirit name that responded
}
```

### Spirit Configuration
```typescript
interface SpiritConfig {
  name: string;
  displayName: string;
  bio: string;
  icon: string;
  steeringFile: string;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Spirit selection updates UI state
*For any* spirit from the available list, when selected, the UI state should reflect that selection with appropriate highlighting.
**Validates: Requirements 1.2**

### Property 2: Summon request format
*For any* valid spirit and prompt combination, the POST request to /summon should contain both fields in the correct format, and the response should include both text and persona fields.
**Validates: Requirements 1.3, 4.4**

### Property 3: Response triggers animation
*For any* completed summon request, the system should trigger planchette animation and progressive text display.
**Validates: Requirements 1.4, 2.1, 2.2**

### Property 4: Environment-based routing
*For any* summon request, if OPENAI_API_KEY exists, the system should call OpenAI API; otherwise, it should return a mock response.
**Validates: Requirements 1.5, 5.1**

### Property 5: Accessibility attributes present
*For any* interactive element in the UI, appropriate aria labels should be present for screen reader compatibility.
**Validates: Requirements 2.5**

### Property 6: Steering document usage
*For any* spirit, the system prompt should exactly match the content from the corresponding steering document file.
**Validates: Requirements 3.1, 7.4**

### Property 7: Response word limit
*For any* first response from any spirit, the word count should be under 200 words.
**Validates: Requirements 3.5**

### Property 8: Code sample inclusion
*For any* prompt requesting code, the response should contain a code block with at least one line of code.
**Validates: Requirements 4.1**

### Property 9: Debugging list format
*For any* prompt matching the pattern "why is my X failing", the response should contain a bullet list structure.
**Validates: Requirements 4.2**

### Property 10: Code formatting applied
*For any* response containing code blocks, the display should apply appropriate formatting markup.
**Validates: Requirements 4.3**

### Property 11: Mock response structure
*For any* mock response (when no API key exists), the response should echo the original prompt and include persona-styled formatting.
**Validates: Requirements 5.2**

### Property 12: Input validation
*For any* request to /summon, if spirit or prompt fields are missing, the system should return a 400-level HTTP status code with an error message.
**Validates: Requirements 5.3, 5.4**

### Property 13: Keyboard navigation
*For any* spirit selector state, left/right arrow keys should change selection, Enter should confirm selection, and focus should be visually indicated.
**Validates: Requirements 8.1, 8.2, 8.3**

### Property 14: Spirit bio display
*For any* rendered spirit card, the display should include an icon and bio text loaded from the steering document.
**Validates: Requirements 8.4**

## Error Handling

### Frontend Error Handling
- Network errors during /summon requests should display user-friendly error messages
- Invalid spirit selection should be prevented at the UI level
- Empty prompts should be rejected before sending requests
- Timeout handling for slow API responses (30 second timeout)

### Backend Error Handling
- Missing or invalid request fields return 400 Bad Request
- OpenAI API failures fall back to mock responses with error logging
- Missing steering documents return 500 Internal Server Error with descriptive message
- CORS errors are prevented with appropriate headers
- Unhandled exceptions are caught and logged with 500 status

### Validation Rules
- Spirit must be one of: "Ada", "Dennis", "Grace"
- Prompt must be non-empty string, max 1000 characters
- Response text must be non-empty
- Persona field must match requested spirit

## Testing Strategy

### Unit Testing Approach

Unit tests will verify specific examples and edge cases:

**Frontend Unit Tests:**
- OuijaBoard component renders with all child components
- SpiritSelector displays correct number of spirit cards
- Planchette component accepts position props
- Empty prompt submission is blocked
- Network error displays error message

**Backend Unit Tests:**
- /summon endpoint validates request body
- Missing spirit field returns 400 error
- Missing prompt field returns 400 error
- Persona adapter loads steering documents
- Mock response includes persona name

**Integration Tests:**
- Full summon flow from UI to API and back
- Keyboard navigation through spirit selection
- Typing animation completes for response text

### Property-Based Testing Approach

Property-based tests will verify universal properties across all inputs using **fast-check** library:

**Configuration:**
- Minimum 100 iterations per property test
- Each test tagged with format: `**Feature: ouija-coder, Property {number}: {property_text}**`
- Each correctness property implemented by a SINGLE property-based test

**Property Test Coverage:**

1. **Spirit Selection Property** - Generate random spirit selections, verify UI state updates
2. **Request Format Property** - Generate random spirit/prompt pairs, verify request structure
3. **Animation Trigger Property** - Generate random responses, verify animation triggers
4. **Environment Routing Property** - Test with/without API key, verify correct path taken
5. **Accessibility Property** - Generate random UI states, verify aria labels present
6. **Steering Document Property** - For each spirit, verify system prompt matches file content
7. **Word Limit Property** - Generate random prompts, verify responses under 200 words
8. **Code Sample Property** - Generate code-requesting prompts, verify code blocks present
9. **Debug List Property** - Generate "why is X failing" prompts, verify bullet lists
10. **Code Formatting Property** - Generate responses with code, verify formatting applied
11. **Mock Response Property** - Generate random prompts in mock mode, verify echo behavior
12. **Validation Property** - Generate invalid requests, verify 400 errors
13. **Keyboard Navigation Property** - Generate random key sequences, verify selection changes
14. **Bio Display Property** - For each spirit, verify icon and bio rendered

### Test Organization

```
src/
  client/
    components/
      __tests__/
        OuijaBoard.test.tsx
        Planchette.test.tsx
        SpiritSelector.test.tsx
    __tests__/
      integration.test.tsx
      properties.test.tsx  # Property-based tests
  server/
    __tests__/
      summon.test.ts
      persona.test.ts
      properties.test.ts   # Property-based tests
```

## Implementation Details

### Frontend Build Configuration

**Vite Configuration:**
```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/summon': 'http://localhost:3000'
    }
  },
  build: {
    outDir: 'dist/client',
    emptyOutDir: true
  }
});
```

### Backend Build Configuration

**TypeScript Configuration:**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist/server",
    "rootDir": "./src/server",
    "strict": true,
    "esModuleInterop": true
  }
}
```

### Deployment Configuration

**Vercel Configuration (vercel.json):**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "dist/client/**",
      "use": "@vercel/static"
    },
    {
      "src": "src/server/index.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/summon",
      "dest": "/src/server/index.ts"
    },
    {
      "src": "/(.*)",
      "dest": "/dist/client/$1"
    }
  ]
}
```

### Persona Adapter Implementation

The persona adapter will:
1. Read steering documents from `.kiro/steering/{spirit}.md` on initialization
2. Cache system prompts in memory for performance
3. Construct OpenAI API calls with system prompt + user prompt
4. Apply post-processing rules (word limit, code formatting)
5. Fall back to mock responses when API unavailable

**Mock Response Format:**
```
{spirit}: I hear your question about "{prompt}". [Persona-styled response based on spirit character]
```

### Animation Implementation

**Planchette Animation:**
- Use CSS `transform: translate(x, y)` for GPU acceleration
- Transition duration: 800ms with ease-in-out timing
- Path animation: interpolate between coordinate arrays
- Use `requestAnimationFrame` for smooth 60fps updates

**Typing Animation:**
- Reveal characters at 30ms intervals (33 chars/second)
- Pause 200ms at punctuation marks (. ! ?)
- Skip animation on user click/tap
- Use React state updates for character index

### Styling Approach

**Tailwind CSS Classes:**
- `bg-gradient-to-br from-purple-900 to-black` - Board background
- `animate-pulse` - Planchette glow effect
- `text-amber-400` - Mystical text color
- `font-serif` - Classic Ouija board typography
- `shadow-2xl shadow-purple-500/50` - Spooky glow effects

**Custom CSS:**
- Retro texture overlay using CSS filters
- Flicker animation using keyframes
- Focus indicators for accessibility
- Responsive breakpoints for mobile support

## File Structure

```
ouija-coder/
├── .kiro/
│   ├── specs/
│   │   └── ouija_spec.yaml
│   ├── steering/
│   │   ├── ada.md
│   │   ├── dennis.md
│   │   └── grace.md
│   └── hooks/
│       └── auto_generate_components.hook
├── src/
│   ├── client/
│   │   ├── components/
│   │   │   ├── OuijaBoard.tsx
│   │   │   ├── Planchette.tsx
│   │   │   └── SpiritSelector.tsx
│   │   ├── App.tsx
│   │   ├── index.tsx
│   │   └── index.css
│   ├── server/
│   │   ├── index.ts
│   │   ├── persona.ts
│   │   └── types.ts
│   └── shared/
│       └── types.ts
├── dist/
│   ├── client/
│   └── server/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── vercel.json
└── README.md
```

## Security Considerations

- API key stored in environment variables only, never committed
- Input sanitization for prompt text to prevent injection
- CORS restricted to known frontend origins in production
- Rate limiting on /summon endpoint (10 requests/minute per IP)
- Response size limits to prevent memory exhaustion
- No user data persistence (stateless application)

## Performance Considerations

- Steering documents cached in memory after first read
- Frontend bundle size target: < 200KB gzipped
- API response time target: < 2 seconds (OpenAI) or < 100ms (mock)
- Lazy load spirit bios only when selector is visible
- Debounce prompt input to prevent excessive re-renders
- Use React.memo for Planchette component to prevent unnecessary re-renders

## Accessibility Considerations

- ARIA labels on all interactive elements
- Keyboard navigation fully supported
- Focus indicators visible and high contrast
- Screen reader announcements for spirit selection
- Alt text for spirit icons
- Semantic HTML structure
- Color contrast ratios meet WCAG AA standards
- Skip links for keyboard users
