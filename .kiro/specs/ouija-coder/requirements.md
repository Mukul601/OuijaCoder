# Requirements Document

## Introduction

OuijaCoder is a single-page application that provides an interactive Ouija board interface for summoning programming personas (Ada Lovelace, Dennis Ritchie, Grace Hopper) to answer coding questions. The system consists of a React + Vite frontend with spooky animations and a minimal Node/Express backend that shapes responses according to persona characteristics.

## Glossary

- **OuijaCoder System**: The complete application including frontend UI and backend API
- **Spirit**: A programming persona (Ada Lovelace, Dennis Ritchie, or Grace Hopper) that can be summoned
- **Planchette**: The animated cursor element that moves across the Ouija board
- **Summon Request**: An API call containing a spirit name and user prompt
- **Persona Adapter**: Server-side module that shapes responses according to spirit characteristics
- **Steering Document**: Configuration file that defines persona behavior and response style

## Requirements

### Requirement 1

**User Story:** As a developer, I want to select a programming spirit and ask coding questions, so that I can receive guidance styled in that persona's voice.

#### Acceptance Criteria

1. WHEN the user loads the application THEN the OuijaCoder System SHALL display a full-screen Ouija board interface with spirit selection
2. WHEN the user selects a spirit from ["Ada", "Dennis", "Grace"] THEN the OuijaCoder System SHALL highlight the selected spirit card
3. WHEN the user enters a question and clicks Summon THEN the OuijaCoder System SHALL send a POST request to /summon with spirit and prompt
4. WHEN the summon request completes THEN the OuijaCoder System SHALL animate the planchette and display the response character-by-character
5. WHERE an OPENAI_API_KEY environment variable exists THEN the OuijaCoder System SHALL use OpenAI API to generate responses

### Requirement 2

**User Story:** As a developer, I want the Ouija board to have spooky visual effects and smooth animations, so that the experience feels immersive and entertaining.

#### Acceptance Criteria

1. WHEN the planchette animates THEN the OuijaCoder System SHALL smoothly transition between coordinates using CSS transforms
2. WHEN text is revealed THEN the OuijaCoder System SHALL display characters progressively at a readable pace
3. WHEN the board is displayed THEN the OuijaCoder System SHALL render a retro texture background with spooky styling
4. WHEN the header is visible THEN the OuijaCoder System SHALL apply visual effects such as flicker or glow
5. WHILE the user interacts with the interface THEN the OuijaCoder System SHALL maintain accessible aria labels for screen readers

### Requirement 3

**User Story:** As a developer, I want each spirit to respond with their unique personality and expertise, so that answers feel authentic to the historical figure.

#### Acceptance Criteria

1. WHEN a spirit responds THEN the Persona Adapter SHALL apply the system prompt from the corresponding steering document
2. WHEN Ada Lovelace is summoned THEN the Persona Adapter SHALL shape responses with conceptual and algorithmic focus
3. WHEN Dennis Ritchie is summoned THEN the Persona Adapter SHALL shape responses with systems programming and C language focus
4. WHEN Grace Hopper is summoned THEN the Persona Adapter SHALL shape responses with compiler design and practical debugging focus
5. WHEN any spirit responds THEN the Persona Adapter SHALL limit first responses to under 200 words

### Requirement 4

**User Story:** As a developer, I want spirits to provide actionable code samples and debugging steps, so that I can apply their guidance immediately.

#### Acceptance Criteria

1. WHEN a user asks for code THEN the Persona Adapter SHALL include a 3-line code sample in the response
2. WHEN a user asks "why is my X failing" THEN the Persona Adapter SHALL provide a short bullet list of debugging steps
3. WHEN the response includes code THEN the OuijaCoder System SHALL format it appropriately for display
4. WHEN the backend returns a response THEN the OuijaCoder System SHALL include the persona name in the payload

### Requirement 5

**User Story:** As a developer, I want the application to work without an OpenAI API key, so that I can demo and test locally without external dependencies.

#### Acceptance Criteria

1. WHERE no OPENAI_API_KEY environment variable exists THEN the Persona Adapter SHALL return a deterministic mock response
2. WHEN returning a mock response THEN the Persona Adapter SHALL echo the prompt with persona-styled formatting
3. WHEN the /summon endpoint receives a request THEN the OuijaCoder System SHALL validate that spirit and prompt fields exist
4. IF validation fails THEN the OuijaCoder System SHALL return an error response with appropriate HTTP status code

### Requirement 6

**User Story:** As a developer, I want to build and deploy the application easily, so that I can share it with others and deploy to Vercel.

#### Acceptance Criteria

1. WHEN running npm run build THEN the OuijaCoder System SHALL produce a static site bundle ready for deployment
2. WHEN running npm run dev THEN the OuijaCoder System SHALL start both frontend and backend development servers
3. WHEN deploying to Vercel THEN the OuijaCoder System SHALL use the provided configuration for routing and environment
4. WHEN the project is cloned THEN the OuijaCoder System SHALL include a README with run and deploy instructions

### Requirement 7

**User Story:** As a developer using Kiro, I want spec files, steering documents, and hooks organized in .kiro directories, so that Kiro can assist with code generation and persona management.

#### Acceptance Criteria

1. WHEN the project is initialized THEN the OuijaCoder System SHALL create .kiro/specs/ouija_spec.yaml with component specifications
2. WHEN persona behavior is defined THEN the OuijaCoder System SHALL store steering documents at .kiro/steering/ for each spirit
3. WHEN component generation is needed THEN the OuijaCoder System SHALL provide a hook at .kiro/hooks/ for automation
4. WHEN the Persona Adapter loads system prompts THEN the OuijaCoder System SHALL read steering documents verbatim

### Requirement 8

**User Story:** As a developer, I want the spirit selector to be keyboard accessible, so that users can navigate without a mouse.

#### Acceptance Criteria

1. WHEN the spirit selector has focus THEN the OuijaCoder System SHALL support left and right arrow keys for navigation
2. WHEN a spirit card is focused THEN the OuijaCoder System SHALL provide visual indication of focus state
3. WHEN the user presses Enter on a focused spirit THEN the OuijaCoder System SHALL select that spirit
4. WHEN spirits are rendered THEN the OuijaCoder System SHALL display icons and short bios from steering documents

### Requirement 9

**User Story:** As a developer, I want TypeScript types for API requests and responses, so that the codebase is type-safe and maintainable.

#### Acceptance Criteria

1. WHEN the server handles requests THEN the OuijaCoder System SHALL use SummonRequest interface for validation
2. WHEN the server returns responses THEN the OuijaCoder System SHALL use SummonResponse interface for structure
3. WHEN types are defined THEN the OuijaCoder System SHALL export them from a shared types module
4. WHEN the API contract changes THEN the OuijaCoder System SHALL enforce type safety at compile time

### Requirement 10

**User Story:** As a developer, I want basic smoke tests for the API, so that I can verify the system works correctly.

#### Acceptance Criteria

1. WHEN tests are run THEN the OuijaCoder System SHALL POST to /summon using the mock path
2. WHEN the mock response is received THEN the OuijaCoder System SHALL assert the response shape matches SummonResponse
3. WHEN the test suite executes THEN the OuijaCoder System SHALL validate that required fields are present
4. WHEN tests complete THEN the OuijaCoder System SHALL report pass or fail status
