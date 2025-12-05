# 🔮 OuijaCoder

> Summon the spirits of legendary programmers to answer your coding questions

OuijaCoder is an interactive web application that brings programming history to life. Ask coding questions and receive guidance from the spirits of Ada Lovelace, Dennis Ritchie, and Grace Hopper—each responding in their unique voice and expertise.

```
     _______________
    /               \
   /  A B C D E F G  \
  |  H I J K L M N O |
  |  P Q R S T U V W |
  |   X Y Z  1 2 3   |
  |                  |
  |    👻 → 💻       |
   \________________/
```

## ✨ Features

- **Three Legendary Personas**: Choose from Ada Lovelace (algorithms & theory), Dennis Ritchie (systems & C), or Grace Hopper (compilers & debugging)
- **Spooky Animations**: Watch the planchette glide across the board as responses appear character-by-character
- **Keyboard Accessible**: Full keyboard navigation support for spirit selection
- **Works Offline**: Mock responses available without an OpenAI API key
- **Built with Kiro**: Developed using Kiro's spec-driven development workflow

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- (Optional) OpenAI API key for AI-powered responses

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ouija-coder.git
cd ouija-coder

# Install dependencies
npm install
```

### Running Locally

```bash
# Start both frontend and backend development servers
npm run dev
```

This will start:
- Frontend (Vite): http://localhost:5173
- Backend (Express): http://localhost:3000

The frontend automatically proxies API requests to the backend.

### Building for Production

```bash
# Build both client and server
npm run build
```

This creates:
- `dist/client/` - Static frontend bundle
- `dist/server/` - Compiled backend code

### Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode
npm run test:watch
```

## 🌐 Deploying to Vercel

Deploy with a single command:

```bash
npx vercel --prod
```

**Environment Variables:**

Set `OPENAI_API_KEY` in your Vercel project settings to enable AI-powered responses. Without it, the app uses mock responses.

## 📁 Project Structure

```
ouija-coder/
├── .kiro/                    # Kiro development artifacts
│   ├── specs/               # Feature specifications
│   │   └── ouija-coder/
│   │       ├── requirements.md  # EARS-formatted requirements
│   │       ├── design.md        # Architecture & correctness properties
│   │       └── tasks.md         # Implementation task list
│   ├── steering/            # Persona behavior definitions
│   │   ├── ada.md          # Ada Lovelace persona
│   │   ├── dennis.md       # Dennis Ritchie persona
│   │   └── grace.md        # Grace Hopper persona
│   └── hooks/              # Automation hooks
├── src/
│   ├── client/             # React frontend
│   │   ├── components/
│   │   │   ├── OuijaBoard.tsx    # Main board component
│   │   │   ├── Planchette.tsx    # Animated cursor
│   │   │   └── SpiritSelector.tsx # Spirit selection UI
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── server/             # Express backend
│   │   ├── index.ts        # API server
│   │   └── persona.ts      # Persona adapter
│   └── shared/             # Shared TypeScript types
│       └── types.ts
├── package.json
├── vite.config.ts
└── vercel.json             # Deployment configuration
```

## 🤖 The .kiro Directory

The `.kiro/` directory contains artifacts from Kiro-assisted development:

### Specs (`/specs/`)
Contains the complete feature specification following spec-driven development:
- **requirements.md**: User stories with EARS-formatted acceptance criteria
- **design.md**: Architecture, components, and 14 correctness properties
- **tasks.md**: Incremental implementation plan with 16 tasks

### Steering Documents (`/steering/`)
Persona behavior definitions that shape AI responses:
- Each file defines a historical programmer's bio, speaking style, and expertise
- The backend reads these verbatim to construct system prompts
- Ensures authentic, character-appropriate responses

### Hooks (`/hooks/`)
Automation scripts for development workflows (currently contains component generation hook)

## 🎯 How Kiro Was Used

This project was built using Kiro's spec-driven development workflow:

1. **Requirements Gathering**: Started with a rough idea and iteratively refined it into formal EARS-formatted requirements with acceptance criteria
2. **Design Phase**: Created a comprehensive design document including architecture diagrams, component interfaces, and 14 correctness properties for property-based testing
3. **Task Planning**: Broke down the design into 16 incremental, actionable coding tasks
4. **Implementation**: Executed tasks one-by-one with Kiro's assistance, writing both unit tests and property-based tests
5. **Steering Documents**: Used Kiro's steering feature to define persona behaviors that the backend reads at runtime

The result: a well-architected, tested application built incrementally with clear requirements traceability.

## 🎬 Demo Video Script Outline

**Opening (0:00-0:15)**
- Show the spooky landing page with the Ouija board
- Highlight the three spirit cards: Ada, Dennis, Grace

**Spirit Selection (0:15-0:30)**
- Demonstrate keyboard navigation (arrow keys)
- Show focus indicators and accessibility features
- Select Grace Hopper

**Asking a Question (0:30-0:50)**
- Type: "Why is my React component re-rendering too much?"
- Click the "Summon" button
- Watch the planchette animate across the board

**Response Animation (0:50-1:10)**
- Show character-by-character typing animation
- Highlight Grace's practical, debugging-focused response
- Point out the 200-word limit and clear formatting

**Switching Spirits (1:10-1:30)**
- Select Dennis Ritchie
- Ask: "How do I debug a segmentation fault?"
- Show Dennis's systems-programming perspective

**Final Spirit (1:30-1:50)**
- Select Ada Lovelace
- Ask: "What's the best way to design a sorting algorithm?"
- Show Ada's algorithmic and theoretical approach

**Closing (1:50-2:00)**
- Show the .kiro directory structure
- Mention it works offline with mock responses
- Display GitHub link and deployment URL

## 🧪 Testing

The project includes comprehensive testing:

- **Unit Tests**: Verify specific examples and edge cases
- **Property-Based Tests**: Use fast-check to verify universal properties across 100+ random inputs
- **Integration Tests**: Test full user flows from UI to API

Each correctness property from the design document is implemented as a property-based test, ensuring the system behaves correctly across all valid inputs.

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite 5, TypeScript 5, Tailwind CSS
- **Backend**: Express 4, Node 18+, TypeScript 5
- **AI**: OpenAI API (gpt-4o-mini) - optional
- **Testing**: Vitest, fast-check (property-based testing)
- **Deployment**: Vercel

## 📝 API Reference

### POST /summon

Summon a programming spirit to answer a question.

**Request:**
```json
{
  "spirit": "Ada" | "Dennis" | "Grace",
  "prompt": "Your coding question here"
}
```

**Response:**
```json
{
  "text": "The spirit's response...",
  "persona": "Ada"
}
```

**Error Responses:**
- `400 Bad Request`: Missing or invalid spirit/prompt fields
- `500 Internal Server Error`: Server-side error

## 🤝 Contributing

This project was built as a demonstration of spec-driven development with Kiro. Feel free to fork and experiment!

## 📄 License

MIT

## 🙏 Acknowledgments

- Ada Lovelace, Dennis Ritchie, and Grace Hopper for their pioneering contributions to computing
- Kiro for enabling structured, spec-driven development
- The open-source community for the amazing tools that made this possible

---

*Built with 🔮 and ⌨️ using Kiro's spec-driven development workflow*
