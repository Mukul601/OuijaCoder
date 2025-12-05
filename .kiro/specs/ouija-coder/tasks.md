# Implementation Plan

- [x] 1. Initialize project structure and configuration
  - Create root package.json with scripts for dev, build, and test
  - Set up Vite configuration with React plugin and proxy for backend
  - Create TypeScript configurations for client and server
  - Set up Tailwind CSS configuration
  - Create .gitignore for node_modules, dist, and .env files
  - Create directory structure: src/client, src/server, src/shared
  - _Requirements: 6.1, 6.2_

- [x] 2. Create shared TypeScript types
  - Define SummonRequest interface with spirit and prompt fields
  - Define SummonResponse interface with text and persona fields
  - Define SpiritConfig interface for spirit metadata
  - Export all types from src/shared/types.ts
  - _Requirements: 9.1, 9.2, 9.3_

- [x] 3. Create Kiro steering documents for personas
  - Write .kiro/steering/ada.md with Ada Lovelace persona guidelines
  - Write .kiro/steering/dennis.md with Dennis Ritchie persona guidelines
  - Write .kiro/steering/grace.md with Grace Hopper persona guidelines
  - Include bio, speaking style, expertise areas, and response constraints
  - Specify 200-word limit, 3-line code samples, and debugging list format
  - _Requirements: 3.1, 3.5, 4.1, 4.2, 7.2_

- [x] 4. Implement persona adapter module
  - Create src/server/persona.ts with getSystemPrompt function
  - Implement function to read steering documents from .kiro/steering/
  - Cache steering document content in memory
  - Implement generateResponse function with OpenAI API integration
  - Add fallback to mock responses when OPENAI_API_KEY is not set
  - Implement mock response that echoes prompt with persona styling
  - Enforce 200-word limit on responses
  - _Requirements: 3.1, 3.5, 5.1, 5.2, 7.4_

- [x] 4.1 Write property test for steering document loading
  - **Property 6: Steering document usage**
  - **Validates: Requirements 3.1, 7.4**

- [x] 4.2 Write property test for word limit
  - **Property 7: Response word limit**
  - **Validates: Requirements 3.5**

- [x] 4.3 Write property test for mock response structure
  - **Property 11: Mock response structure**
  - **Validates: Requirements 5.2**

- [x] 4.4 Write property test for environment-based routing
  - **Property 4: Environment-based routing**
  - **Validates: Requirements 1.5, 5.1**

- [x] 5. Implement Express backend server
  - Create src/server/index.ts with Express app setup
  - Enable CORS middleware for frontend origin
  - Implement POST /summon endpoint
  - Add request validation for spirit and prompt fields
  - Return 400 error for missing or invalid fields
  - Call persona adapter and return SummonResponse
  - Add error handling for persona adapter failures
  - Start server on port 3000
  - _Requirements: 1.3, 5.3, 5.4_

- [ ]* 5.1 Write property test for input validation
  - **Property 12: Input validation**
  - **Validates: Requirements 5.3, 5.4**

- [ ]* 5.2 Write property test for request format
  - **Property 2: Summon request format**
  - **Validates: Requirements 1.3, 4.4**

- [ ]* 5.3 Write unit tests for /summon endpoint
  - Test successful summon with valid request
  - Test 400 error for missing spirit field
  - Test 400 error for missing prompt field
  - Test response includes persona field
  - _Requirements: 1.3, 5.3, 5.4_

- [x] 6. Implement Planchette component
  - Create src/client/components/Planchette.tsx
  - Accept position {x, y} and animating boolean props
  - Render circular cursor element with spooky styling
  - Apply CSS transform for position updates
  - Add CSS transition for smooth movement (800ms ease-in-out)
  - Export component with TypeScript interface
  - _Requirements: 2.1_

- [ ]* 6.1 Write unit test for Planchette component
  - Test component renders with position props
  - Test CSS transform is applied correctly
  - _Requirements: 2.1_

- [x] 7. Implement SpiritSelector component
  - Create src/client/components/SpiritSelector.tsx
  - Accept spirits array, onSelect callback, and selectedSpirit props
  - Render spirit cards with icons and bios
  - Load bio content from spirit configurations
  - Implement keyboard navigation with left/right arrow keys
  - Implement Enter key to confirm selection
  - Apply focus styling and aria labels
  - Highlight selected spirit card
  - Export component with TypeScript interface
  - _Requirements: 1.2, 8.1, 8.2, 8.3, 8.4_

- [ ]* 7.1 Write property test for keyboard navigation
  - **Property 13: Keyboard navigation**
  - **Validates: Requirements 8.1, 8.2, 8.3**

- [ ]* 7.2 Write property test for spirit selection
  - **Property 1: Spirit selection updates UI state**
  - **Validates: Requirements 1.2**

- [ ]* 7.3 Write property test for bio display
  - **Property 14: Spirit bio display**
  - **Validates: Requirements 8.4**

- [ ]* 7.4 Write unit tests for SpiritSelector component
  - Test renders correct number of spirit cards
  - Test onSelect callback is called on click
  - Test keyboard navigation changes selection
  - _Requirements: 1.2, 8.1, 8.3_

- [x] 8. Implement OuijaBoard component
  - Create src/client/components/OuijaBoard.tsx
  - Accept spirits array and onSummon callback props
  - Render full-screen board with retro texture background
  - Include input field for user question
  - Include Summon button
  - Render SpiritSelector component
  - Render Planchette component
  - Manage state for selected spirit, prompt, and response
  - Implement typing animation for response text (30ms per character)
  - Trigger planchette animation when response arrives
  - Display error messages for network failures
  - Apply spooky styling with Tailwind classes
  - Add aria labels for accessibility
  - Export component with TypeScript interface
  - _Requirements: 1.1, 1.4, 2.2, 2.3, 2.5_

- [ ]* 8.1 Write property test for response animation
  - **Property 3: Response triggers animation**
  - **Validates: Requirements 1.4, 2.1, 2.2**

- [ ]* 8.2 Write property test for accessibility
  - **Property 5: Accessibility attributes present**
  - **Validates: Requirements 2.5**

- [ ]* 8.3 Write unit tests for OuijaBoard component
  - Test component renders with all child components
  - Test empty prompt is blocked from submission
  - Test error message displays on network failure
  - _Requirements: 1.1, 1.4_

- [x] 9. Implement main App component
  - Create src/client/App.tsx
  - Render header with title and spooky effects (flicker, glow)
  - Render OuijaBoard with spirits ["Ada", "Dennis", "Grace"]
  - Implement onSummon handler that POSTs to /summon endpoint
  - Parse JSON response and pass to OuijaBoard
  - Handle fetch errors gracefully
  - Apply global styling with Tailwind
  - Export App component
  - _Requirements: 1.3, 2.4_

- [x] 10. Create entry point and styles
  - Create src/client/index.tsx with React root rendering
  - Create src/client/index.css with Tailwind imports
  - Add custom CSS for retro texture overlay
  - Add keyframe animations for flicker effect
  - Add focus indicator styles for accessibility
  - Add responsive breakpoints for mobile
  - _Requirements: 1.1, 2.3, 2.4_

- [x] 11. Create Kiro specification file
  - Write .kiro/specs/ouija_spec.yaml with component specifications
  - Document OuijaBoard, Planchette, and SpiritSelector components
  - Include props, responsibilities, and styling requirements
  - Reference steering documents for persona behavior
  - _Requirements: 7.1_

- [x] 12. Create Kiro hook for component generation
  - Write .kiro/hooks/auto_generate_components.hook
  - Add shell script that runs component generation command
  - Reference ouija_spec.yaml for component specifications
  - Include usage instructions in comments
  - _Requirements: 7.3_

- [x] 13. Add property tests for code formatting
  - **Property 8: Code sample inclusion**
  - **Validates: Requirements 4.1**

- [ ]* 13.1 Write property test for code sample inclusion
  - Generate prompts requesting code
  - Verify responses contain code blocks
  - _Requirements: 4.1_

- [ ]* 13.2 Write property test for debugging list format
  - **Property 9: Debugging list format**
  - **Validates: Requirements 4.2**

- [ ]* 13.3 Write property test for code formatting
  - **Property 10: Code formatting applied**
  - **Validates: Requirements 4.3**

- [x] 14. Create Vercel deployment configuration
  - Write vercel.json with build and route configurations
  - Configure static file serving for frontend bundle
  - Configure serverless function for backend API
  - Set up environment variable for OPENAI_API_KEY
  - _Requirements: 6.3_

- [x] 15. Write comprehensive README
  - Add project description and overview
  - Document how to run locally (npm install, npm run dev)
  - Document how to build for production (npm run build)
  - Document how to deploy to Vercel (one-liner command)
  - Explain .kiro directory structure (specs, steering, hooks)
  - Describe how Kiro was used in development
  - Include demo video script outline
  - Add screenshots or ASCII art of UI
  - _Requirements: 6.4_

- [x] 16. Checkpoint - Ensure all tests pass
  - Run all unit tests and verify they pass
  - Run all property-based tests and verify they pass
  - Fix any failing tests
  - Ask the user if questions arise
  - _Requirements: All_
