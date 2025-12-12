# Monarch TickMiss

A consumer utility app that helps people turn traffic/parking tickets into clean, ready-to-send dispute packages.

## Features

- **Ticket Capture & Parsing**: Upload photos or PDFs of tickets with automatic OCR extraction
- **Guided Questionnaire**: Step-by-step flow to gather defense information
- **AI-Generated Dispute Letters**: Professional letters tailored to your jurisdiction
- **Submission Instructions**: Clear next steps for submitting your dispute

## Quick Start

### Prerequisites
- Node.js 18+
- Google GenAI API key ([Get one here](https://makersuite.google.com/app/apikey))

### Setup Steps

1. **Frontend Setup:**
   ```bash
   npm install
   ```
   
   Update `app.json` with your API key:
   ```json
   {
     "expo": {
       "extra": {
         "API_BASE_URL": "http://localhost:3000/api",
         "GOOGLE_GENAI_API_KEY": "your_api_key_here"
       }
     }
   }
   ```
   
   **Important:** If testing on a physical device or Android emulator:
   - iOS Simulator: Use `http://localhost:3000/api` ✓
   - Android Emulator: Use `http://10.0.2.2:3000/api`
   - Physical Device: Use `http://YOUR_COMPUTER_IP:3000/api` (e.g., `http://192.168.1.73:3000/api`)
   
   To find your computer's IP: Run `ipconfig getifaddr en0` (Mac) or `ipconfig` (Windows)

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```
   
   Edit `backend/.env` and set:
   ```
   GOOGLE_GENAI_API_KEY=your_api_key_here
   JWT_SECRET=your-random-secret-key-min-32-chars
   PORT=3000
   ```

3. **Start Backend:**
   ```bash
   cd backend
   npm run dev
   ```

4. **Start Frontend (in new terminal):**
   ```bash
   npm start
   ```

See [SETUP.md](./SETUP.md) for detailed instructions.

## Project Structure

```
src/
  api/          # API client functions
  components/   # Reusable UI components
  hooks/        # React Query hooks
  navigation/   # Navigation setup
  screens/      # Screen components
  types/        # TypeScript types
  utils/        # Utility functions (AI, formatters, storage)
  config/       # Configuration (env vars)
```

## Tech Stack

- **Expo** - React Native framework
- **React Navigation** - Navigation
- **TanStack Query** - Data fetching and state management
- **Google GenAI** - AI-powered OCR and letter generation
- **TypeScript** - Type safety

## Legal Disclaimer

This app generates document templates and is not legal advice. For serious offenses, consult a qualified attorney.

## License

Private

