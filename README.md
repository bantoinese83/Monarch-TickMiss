# Monarch TickMiss

A production-ready React Native mobile application that transforms traffic and parking tickets into professionally formatted dispute letters using AI-powered OCR and letter generation.

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [Development](#development)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Authentication Flow](#authentication-flow)
- [Data Models](#data-models)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## 🎯 Overview

Monarch TickMiss is a full-stack mobile application that helps users dispute traffic and parking tickets by:

1. **Capturing Tickets**: Upload ticket images/PDFs with automatic OCR extraction
2. **Guided Questionnaire**: Step-by-step flow to gather defense information
3. **AI Letter Generation**: Creates jurisdiction-specific dispute letters using Google Gemini AI
4. **Submission Guidance**: Provides clear instructions for submitting disputes

### Key Features

- 📸 **OCR Ticket Parsing**: Automatic extraction of ticket information using Google Gemini Vision API
- 🤖 **AI-Powered Letter Generation**: Context-aware dispute letters tailored to specific jurisdictions
- 📍 **Region-Specific Templates**: Customized questionnaires and letter formats per jurisdiction
- 💳 **Payment Integration**: Stripe integration for one-time and subscription payments
- 🔐 **Secure Authentication**: JWT-based auth with anonymous and registered user support
- 📱 **Cross-Platform**: iOS and Android support via Expo

## 🏗️ Architecture

### System Architecture

```
┌─────────────────┐
│  React Native    │
│  (Expo) Client   │
│                  │
│  - Screens       │
│  - Components    │
│  - Navigation    │
│  - State Mgmt    │
└────────┬─────────┘
         │ HTTP/REST
         │ JWT Auth
         ▼
┌─────────────────┐
│  Express.js API │
│  (Node.js)      │
│                 │
│  - REST Routes   │
│  - Auth Middleware│
│  - Business Logic│
└────────┬─────────┘
         │
         ├──► Google Gemini AI API
         │    - OCR (gemini-2.5-flash-lite)
         │    - Letter Generation
         │
         └──► Stripe API
              - Payment Intents
              - Webhooks
```

### Data Flow

1. **Ticket Upload Flow**:
   ```
   User Upload → Multer (File Upload) → OCR Service → Gemini API → 
   Extracted Fields → Ticket Creation → Template Matching
   ```

2. **Letter Generation Flow**:
   ```
   Questionnaire Answers → Letter Draft → Gemini API → 
   Markdown Response → Plain Text Conversion → Letter Preview
   ```

3. **Payment Flow**:
   ```
   Letter Draft → Payment Intent → Stripe API → 
   Client Secret → Payment Sheet → Webhook → Payment Confirmation
   ```

## 🛠️ Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **React Native** | 0.81.5 | Mobile framework |
| **Expo** | ~54.0.29 | Development platform |
| **TypeScript** | 5.9.2 | Type safety |
| **React Navigation** | 6.x | Navigation |
| **TanStack Query** | 5.17.19 | Data fetching & caching |
| **Expo Secure Store** | ~14.0.0 | Secure token storage |
| **Stripe React Native** | 0.57.1 | Payment processing |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 18+ | Runtime |
| **Express.js** | 4.18.2 | Web framework |
| **TypeScript** | 5.3.3 | Type safety |
| **Google GenAI SDK** | 1.33.0 | AI/OCR services |
| **Stripe** | 20.0.0 | Payment processing |
| **JWT** | 9.0.2 | Authentication |
| **Multer** | 1.4.5 | File upload handling |

### AI Services

- **Google Gemini 2.5 Flash Lite**: OCR and letter generation
- **Model**: `gemini-2.5-flash-lite` (optimized for speed and cost)

## 📦 Prerequisites

### Required

- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher (or yarn/pnpm)
- **Google GenAI API Key**: [Get one here](https://makersuite.google.com/app/apikey)
- **Expo CLI**: `npm install -g expo-cli` (optional, included with project)

### Optional (for payments)

- **Stripe Account**: [Sign up](https://stripe.com) for payment processing
- **Stripe Test Keys**: Available in Stripe Dashboard

### Development Tools

- **VS Code** (recommended) with TypeScript extension
- **Expo Go** app (iOS/Android) for testing
- **Postman/Insomnia** for API testing

## 🚀 Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/bantoinese83/Monarch-TickMiss.git
cd Monarch-TickMiss
```

### 2. Install Dependencies

```bash
# Install root dependencies (frontend)
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

Or use the setup script:

```bash
npm run setup
```

### 3. Backend Configuration

Create `.env` file in `backend/` directory:

```bash
cd backend
cp .env.example .env  # If example exists, or create manually
```

Edit `backend/.env`:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Google GenAI API
GOOGLE_GENAI_API_KEY=your_google_genai_api_key_here

# JWT Authentication
JWT_SECRET=your-random-secret-key-minimum-32-characters-long

# Stripe (Optional - for payment features)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# AI Configuration
USE_MOCK_LETTER=false  # Set to true for development without API calls
```

**Security Note**: Never commit `.env` files. They are already in `.gitignore`.

### 4. Frontend Configuration

Edit `app.json` in the root directory:

```json
{
  "expo": {
    "extra": {
      "API_BASE_URL": "http://localhost:3000/api",
      "GOOGLE_GENAI_API_KEY": "your_google_genai_api_key_here",
      "STRIPE_PUBLISHABLE_KEY": "pk_test_your_stripe_publishable_key"
    }
  }
}
```

#### API Base URL Configuration

The `API_BASE_URL` depends on your testing environment:

| Environment | URL Format | Example |
|-------------|------------|---------|
| **iOS Simulator** | `http://localhost:3000/api` | `http://localhost:3000/api` |
| **Android Emulator** | `http://10.0.2.2:3000/api` | `http://10.0.2.2:3000/api` |
| **Physical Device** | `http://YOUR_IP:3000/api` | `http://192.168.1.73:3000/api` |

**Finding Your IP Address**:

```bash
# macOS/Linux
ipconfig getifaddr en0
# or
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig
# Look for IPv4 Address under your active network adapter
```

### 5. Start Development Servers

**Terminal 1 - Backend**:

```bash
cd backend
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:3000
📝 API available at http://localhost:3000/api
```

**Terminal 2 - Frontend**:

```bash
npm start
```

This will:
- Start Expo development server
- Open Expo DevTools in browser
- Show QR code for Expo Go app

### 6. Test the Application

1. **Expo Go** (Recommended for quick testing):
   - Install Expo Go app on your phone
   - Scan QR code from terminal
   - Note: Stripe features require development build

2. **iOS Simulator** (macOS only):
   ```bash
   npm run ios
   ```

3. **Android Emulator**:
   ```bash
   npm run android
   ```

## ⚙️ Configuration

### Environment Variables

#### Backend (`.env`)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `PORT` | No | Server port | `3000` |
| `NODE_ENV` | No | Environment | `development` |
| `GOOGLE_GENAI_API_KEY` | Yes | Google AI API key | `AIzaSy...` |
| `JWT_SECRET` | Yes | JWT signing secret (min 32 chars) | `random-secret-key-32-chars-min` |
| `STRIPE_SECRET_KEY` | No | Stripe secret key | `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | No | Stripe webhook secret | `whsec_...` |
| `USE_MOCK_LETTER` | No | Use mock letters (dev only) | `false` |

#### Frontend (`app.json` extra)

| Variable | Required | Description |
|----------|----------|-------------|
| `API_BASE_URL` | Yes | Backend API URL |
| `GOOGLE_GENAI_API_KEY` | Yes | Google AI API key |
| `STRIPE_PUBLISHABLE_KEY` | No | Stripe publishable key |

### JWT Secret Generation

Generate a secure JWT secret:

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Using OpenSSL
openssl rand -hex 32
```

## 💻 Development

### Available Scripts

#### Frontend (Root)

```bash
npm start          # Start Expo dev server
npm run ios        # Start iOS simulator
npm run android    # Start Android emulator
npm run web        # Start web version
npm run setup      # Install all dependencies
```

#### Backend

```bash
cd backend
npm run dev        # Start dev server with hot reload (tsx watch)
npm run build      # Compile TypeScript to JavaScript
npm start          # Run production build
```

### Development Workflow

1. **Start Backend**: `cd backend && npm run dev`
2. **Start Frontend**: `npm start` (in root)
3. **Make Changes**: Files auto-reload
4. **Test API**: Use Postman or test endpoints directly
5. **View Logs**: Check both terminal windows

### Code Structure

```
monarch-tickmiss/
├── src/                    # Frontend source
│   ├── api/                # API client functions
│   │   ├── client.ts       # Base HTTP client with auth
│   │   ├── auth.ts         # Authentication endpoints
│   │   ├── tickets.ts      # Ticket operations
│   │   ├── templates.ts    # Template fetching
│   │   ├── letterDrafts.ts # Letter draft operations
│   │   └── payments.ts     # Payment operations
│   ├── components/         # Reusable components
│   │   ├── ui/             # Base UI components
│   │   ├── branding/       # Brand components (Logo)
│   │   ├── ticket/         # Ticket-specific components
│   │   ├── questionnaire/  # Questionnaire components
│   │   └── letter/         # Letter components
│   ├── hooks/              # React Query hooks
│   │   ├── useAuth.ts      # Authentication hook
│   │   ├── useTicket.ts    # Ticket operations
│   │   ├── useQuestionnaire.ts # Questionnaire state
│   │   └── ...
│   ├── screens/            # Screen components
│   │   ├── Onboarding/     # Welcome, Region, Disclaimer
│   │   ├── Ticket/         # Ticket upload, review
│   │   ├── Questionnaire/  # Questionnaire flow
│   │   ├── Letter/         # Letter preview, instructions
│   │   ├── Payment/        # Paywall, checkout, success
│   │   └── Auth/           # Login screen
│   ├── navigation/        # Navigation setup
│   ├── theme/             # Design system
│   │   ├── colors.ts      # Color palette
│   │   ├── typography.ts  # Typography styles
│   │   └── spacing.ts     # Spacing constants
│   ├── types/             # TypeScript types
│   └── utils/             # Utility functions
├── backend/               # Backend source
│   ├── src/
│   │   ├── routes/        # Express route handlers
│   │   ├── services/      # Business logic
│   │   │   ├── ocr.ts     # OCR service (Gemini)
│   │   │   └── letterGenerator.ts # Letter generation
│   │   ├── middleware/    # Express middleware
│   │   │   └── auth.ts    # JWT authentication
│   │   ├── db/            # Data layer
│   │   │   └── mockDb.ts  # In-memory database
│   │   └── types/         # TypeScript types
│   └── tsconfig.json      # TypeScript config
└── app.json               # Expo configuration
```

### TypeScript Configuration

Both frontend and backend use strict TypeScript:

- **Strict mode enabled**
- **No implicit any**
- **ES2020 target**
- **Module resolution: node**

## 📡 API Documentation

### Base URL

```
http://localhost:3000/api
```

### Authentication

Most endpoints require JWT authentication. Include token in header:

```
Authorization: Bearer <token>
```

### Endpoints

#### Authentication

##### `POST /api/auth/anonymous`

Create anonymous user session.

**Request**:
```json
{}
```

**Response**:
```json
{
  "userId": "uuid",
  "token": "jwt_token"
}
```

##### `POST /api/auth/register`

Register new user.

**Request**:
```json
{
  "email": "user@example.com",
  "phone": "+1234567890"
}
```

**Response**:
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "phone": "+1234567890",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "subscriptionStatus": "none"
}
```

##### `GET /api/auth/me`

Get current user (requires auth).

**Response**:
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "subscriptionStatus": "none"
}
```

#### Regions

##### `GET /api/regions?query=columbus`

Search regions.

**Query Parameters**:
- `query` (string, optional): Search term

**Response**:
```json
[
  {
    "id": "region-1",
    "name": "Columbus, OH",
    "city": "Columbus",
    "state": "OH",
    "country": "US"
  }
]
```

##### `GET /api/regions/:regionId`

Get specific region.

**Response**:
```json
{
  "id": "region-1",
  "name": "Columbus, OH",
  "city": "Columbus",
  "state": "OH",
  "country": "US",
  "submissionRules": {
    "method": "mail",
    "address": "...",
    "deadlineDays": 30
  }
}
```

#### Tickets

##### `POST /api/tickets`

Create new ticket (requires auth).

**Request**:
```json
{
  "regionId": "region-1",
  "type": "speeding",
  "source": "manual",
  "fields": {
    "violationDate": "2024-01-01",
    "fineAmount": 150
  }
}
```

**Response**:
```json
{
  "id": "ticket-1",
  "userId": "user-1",
  "regionId": "region-1",
  "type": "speeding",
  "source": "manual",
  "fields": {},
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

##### `POST /api/tickets/:ticketId/upload`

Upload ticket image/PDF (requires auth, multipart/form-data).

**Request**: `multipart/form-data`
- `file`: Image or PDF file (max 10MB)

**Response**:
```json
{
  "ticketId": "ticket-1",
  "extractedFields": {
    "violationDate": "2024-01-01",
    "fineAmount": 150,
    "violationType": "Speeding"
  }
}
```

##### `GET /api/tickets/:ticketId`

Get ticket details (requires auth).

##### `PUT /api/tickets/:ticketId`

Update ticket (requires auth).

#### Templates

##### `GET /api/templates?regionId=region-1&ticketType=speeding`

Get template for region and ticket type.

**Query Parameters**:
- `regionId` (string, required)
- `ticketType` (string, required)

**Response**:
```json
{
  "id": "template-1",
  "regionId": "region-1",
  "ticketType": "speeding",
  "questionnaireId": "questionnaire-1",
  "name": "Speeding Ticket Template - Columbus, OH"
}
```

##### `GET /api/templates/:templateId/questionnaire`

Get questionnaire for template.

**Response**:
```json
{
  "id": "questionnaire-1",
  "templateId": "template-1",
  "steps": [
    {
      "id": "step-1",
      "title": "Violation Details",
      "questions": [...]
    }
  ]
}
```

#### Letter Drafts

##### `POST /api/letter-drafts`

Create letter draft (requires auth).

**Request**:
```json
{
  "ticketId": "ticket-1",
  "templateId": "template-1"
}
```

##### `GET /api/letter-drafts/:draftId`

Get letter draft (requires auth).

##### `PUT /api/letter-drafts/:draftId/answers`

Update questionnaire answers (requires auth).

**Request**:
```json
{
  "answers": {
    "question-1": "answer-1"
  }
}
```

##### `POST /api/letter-drafts/:draftId/generate`

Generate letter from draft (requires auth).

**Response**:
```json
{
  "id": "draft-1",
  "status": "preview",
  "content": "Generated letter content...",
  "generatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Payments

##### `POST /api/payments/intent`

Create payment intent (requires auth).

**Request**:
```json
{
  "letterDraftId": "draft-1",
  "planType": "one_time"
}
```

**Response**:
```json
{
  "paymentId": "payment-1",
  "clientSecret": "pi_xxx_secret_xxx",
  "amount": 999,
  "currency": "USD"
}
```

##### `GET /api/payments/:paymentId`

Get payment status (requires auth).

### Error Responses

All errors follow this format:

```json
{
  "error": "Error message"
}
```

**Status Codes**:
- `400`: Bad Request
- `401`: Unauthorized (missing/invalid token)
- `403`: Forbidden (valid token but insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

## 🔐 Authentication Flow

### Anonymous Authentication

1. User opens app
2. App calls `POST /api/auth/anonymous`
3. Backend generates UUID and JWT token
4. Token stored in Expo SecureStore
5. Token included in all subsequent requests

### Token Structure

```typescript
{
  userId: string;  // UUID
  exp: number;     // Expiration timestamp
  iat: number;     // Issued at timestamp
}
```

### Token Expiration

- Default: 30 days
- Stored securely in Expo SecureStore
- Automatically refreshed on app restart

## 📊 Data Models

### User

```typescript
{
  id: string;
  email?: string;
  phone?: string;
  createdAt: string;
  subscriptionStatus: "none" | "active" | "expired";
}
```

### Region

```typescript
{
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  submissionRules: {
    method: "mail" | "online" | "in_person";
    address?: string;
    url?: string;
    deadlineDays: number;
  };
}
```

### Ticket

```typescript
{
  id: string;
  userId: string;
  regionId: string;
  type: "speeding" | "parking" | "red_light" | "other";
  source: "ocr" | "manual";
  fields: Record<string, any>;
  createdAt: string;
}
```

### Letter Draft

```typescript
{
  id: string;
  userId: string;
  ticketId: string;
  templateId: string;
  status: "draft" | "preview" | "generated";
  answers: Record<string, any>;
  content?: string;
  generatedAt?: string;
}
```

### Payment

```typescript
{
  id: string;
  userId: string;
  letterDraftId: string;
  amount: number;  // in cents
  currency: string;
  status: "pending" | "completed" | "failed";
  stripePaymentIntentId?: string;
  createdAt: string;
}
```

## 🚢 Deployment

### Backend Deployment

#### Option 1: Heroku

```bash
# Install Heroku CLI
heroku create monarch-tickmiss-api

# Set environment variables
heroku config:set GOOGLE_GENAI_API_KEY=your_key
heroku config:set JWT_SECRET=your_secret
heroku config:set STRIPE_SECRET_KEY=your_key

# Deploy
git push heroku main
```

#### Option 2: Railway

1. Connect GitHub repository
2. Set environment variables in dashboard
3. Deploy automatically on push

#### Option 3: AWS/DigitalOcean

Use PM2 or Docker for process management:

```bash
# Build
cd backend
npm run build

# Start with PM2
pm2 start dist/index.js --name tickmiss-api
```

### Frontend Deployment

#### Expo EAS Build

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure
eas build:configure

# Build for production
eas build --platform ios
eas build --platform android
```

#### Environment Variables

Update `app.json` with production URLs:

```json
{
  "expo": {
    "extra": {
      "API_BASE_URL": "https://api.yourdomain.com/api",
      "GOOGLE_GENAI_API_KEY": "production_key",
      "STRIPE_PUBLISHABLE_KEY": "pk_live_..."
    }
  }
}
```

### Database Migration

Currently using in-memory database (`mockDb.ts`). For production:

1. Choose database (PostgreSQL, MongoDB, etc.)
2. Create migration scripts
3. Update `backend/src/db/` to use database client
4. Set `DATABASE_URL` in environment

## 🐛 Troubleshooting

### Common Issues

#### 1. "Network request failed"

**Cause**: Backend not running or wrong API URL.

**Solution**:
- Verify backend is running: `curl http://localhost:3000/health`
- Check `API_BASE_URL` in `app.json`
- For physical device, use computer's IP address

#### 2. "API error: 500" when generating letters

**Cause**: Missing or invalid Google GenAI API key.

**Solution**:
- Verify `GOOGLE_GENAI_API_KEY` in both `app.json` and `backend/.env`
- Check API key has proper permissions
- Verify API quota not exceeded

#### 3. Stripe "OnrampSdk not found"

**Cause**: Stripe requires development build, not Expo Go.

**Solution**:
- Use `eas build` to create development build
- Or test payment flow in production build
- Stripe features are disabled in Expo Go (simulated)

#### 4. "JWT_SECRET not set"

**Cause**: Missing JWT secret in backend `.env`.

**Solution**:
- Generate secret: `openssl rand -hex 32`
- Add to `backend/.env`: `JWT_SECRET=generated_secret`

#### 5. OCR not extracting fields

**Cause**: Image quality or API quota.

**Solution**:
- Ensure clear, readable ticket image
- Check Google GenAI API quota
- Verify `USE_MOCK_LETTER=false` in backend `.env`

### Debug Mode

Enable verbose logging:

**Backend**:
```typescript
// In backend/src/index.ts
console.log("Environment:", process.env.NODE_ENV);
console.log("API Key set:", !!process.env.GOOGLE_GENAI_API_KEY);
```

**Frontend**:
```typescript
// In src/api/client.ts
console.log("API Request:", method, url, data);
```

### Health Check

Test backend health:

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🤝 Contributing

### Development Guidelines

1. **Code Style**:
   - Use TypeScript strict mode
   - Follow existing code patterns
   - Use meaningful variable names

2. **Commits**:
   - Use conventional commit messages
   - Example: `feat: add region search functionality`

3. **Testing**:
   - Test on both iOS and Android
   - Verify API endpoints with Postman
   - Check error handling

4. **Pull Requests**:
   - Create feature branch
   - Include description of changes
   - Test thoroughly before submitting

### Code Review Checklist

- [ ] TypeScript types are correct
- [ ] No console.logs in production code
- [ ] Error handling implemented
- [ ] API endpoints tested
- [ ] No sensitive data committed
- [ ] Documentation updated

## 📄 License

Private - All rights reserved

## 🔗 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Google Gemini API](https://ai.google.dev/)
- [Stripe Documentation](https://stripe.com/docs)
- [TanStack Query](https://tanstack.com/query)

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Check existing issues for solutions
- Review troubleshooting section above

---

**Built with ❤️ using React Native, Expo, and Google Gemini AI**
