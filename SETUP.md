# Setup Guide

Complete setup instructions for Monarch TickMiss app.

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- Google GenAI API key (get from [Google AI Studio](https://makersuite.google.com/app/apikey))

## Frontend Setup (Expo App)

1. Navigate to the project root:
```bash
cd /Users/Admin/Desktop/monarch-tickmiss
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:

   Option A: Update `app.json`:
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

   Option B: Create `.env` file (if using expo-env):
   ```
   EXPO_PUBLIC_API_BASE_URL=http://localhost:3000/api
   EXPO_PUBLIC_GOOGLE_GENAI_API_KEY=your_api_key_here
   ```

4. Start the Expo development server:
```bash
npm start
```

## Backend Setup (API Server)

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Edit `.env` and set:
   ```
   GOOGLE_GENAI_API_KEY=your_api_key_here
   JWT_SECRET=your-random-secret-key-min-32-chars
   PORT=3000
   ```

5. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api`

## Running Both Services

You'll need two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm start
```

Then press `i` for iOS simulator or `a` for Android emulator, or scan QR code with Expo Go app.

## Testing the Setup

1. Backend health check:
   ```bash
   curl http://localhost:3000/health
   ```

2. Test anonymous auth:
   ```bash
   curl -X POST http://localhost:3000/api/auth/anonymous
   ```

3. In the Expo app, you should be able to:
   - See the welcome screen
   - Select a region
   - Create a ticket
   - Upload ticket image
   - Complete questionnaire
   - Generate letter

## Troubleshooting

### Backend won't start
- Check that port 3000 is not in use
- Verify `.env` file exists and has required variables
- Check Node.js version: `node --version` (should be 18+)

### Frontend can't connect to backend
- Ensure backend is running on port 3000
- Check `API_BASE_URL` in `app.json` matches backend URL
- For iOS simulator, use `http://localhost:3000/api`
- For Android emulator, use `http://10.0.2.2:3000/api`
- For physical device, use your computer's IP address: `http://192.168.x.x:3000/api`

### OCR not working
- Verify `GOOGLE_GENAI_API_KEY` is set correctly in both frontend and backend
- Check API key has proper permissions
- Review backend logs for OCR errors

### Payment flow
- Currently uses mock payment system
- In production, integrate with Stripe or your payment provider
- Update `backend/src/routes/payments.ts` with real payment logic

## Next Steps

1. Replace mock database with real database (PostgreSQL recommended)
2. Add proper error handling and validation
3. Implement email service for sending letters
4. Add PDF generation for letter export
5. Set up production deployment
6. Add analytics and monitoring

