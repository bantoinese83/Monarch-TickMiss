# Monarch TickMiss Backend API

Express.js backend API for the Monarch TickMiss ticket dispute app.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
   - `GOOGLE_GENAI_API_KEY` - Your Google GenAI API key
   - `JWT_SECRET` - Secret for JWT token signing (use a strong random string in production)
   - `PORT` - Server port (default: 3000)

4. Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api`

## API Endpoints

### Auth
- `POST /api/auth/anonymous` - Create anonymous user session
- `POST /api/auth/register` - Register with email/phone
- `GET /api/auth/me` - Get current user (requires auth)

### Regions
- `GET /api/regions?query=los%20angeles` - Search regions
- `GET /api/regions/:regionId` - Get region details
- `GET /api/regions/:regionId/templates?ticketType=parking` - Get templates for region

### Tickets
- `POST /api/tickets` - Create ticket (requires auth)
- `GET /api/tickets/:ticketId` - Get ticket (requires auth)
- `PUT /api/tickets/:ticketId` - Update ticket (requires auth)
- `POST /api/tickets/:ticketId/ocr` - Upload ticket image for OCR (requires auth)

### Templates
- `GET /api/templates/:templateId/questionnaire` - Get questionnaire
- `GET /api/templates/:templateId/submission-rules` - Get submission rules

### Letter Drafts
- `POST /api/letter-drafts` - Create draft (requires auth)
- `GET /api/letter-drafts/:draftId` - Get draft (requires auth)
- `PUT /api/letter-drafts/:draftId/answers` - Update answers (requires auth)
- `POST /api/letter-drafts/:draftId/generate` - Generate letter (requires auth)
- `POST /api/letter-drafts/:draftId/export/pdf` - Export PDF (requires auth + payment)
- `POST /api/letter-drafts/:draftId/email` - Email letter (requires auth)

### Payments
- `POST /api/payments/intent` - Create payment intent (requires auth)
- `GET /api/payments/:paymentId` - Get payment status (requires auth)
- `POST /api/payments/webhook` - Payment webhook (for payment provider)

## Database

Currently uses an in-memory mock database for development. In production, replace `src/db/mockDb.ts` with actual database integration (PostgreSQL, MongoDB, etc.).

## Authentication

Most endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

Tokens are obtained from `/api/auth/anonymous` or `/api/auth/register`.

## Production Considerations

1. Replace mock database with real database (PostgreSQL recommended)
2. Add proper error handling and logging
3. Implement rate limiting
4. Add input validation (use libraries like `zod` or `joi`)
5. Set up proper CORS configuration
6. Use environment-specific configuration
7. Add database migrations
8. Implement proper payment provider integration (Stripe, etc.)
9. Add email service integration
10. Set up monitoring and error tracking

