# Talky Toon Buddy - Setup Guide

## Overview
This is a Speaking Cartoon Bot that uses AI to generate responses, converts them to speech, and creates animated avatar videos. The project uses React for the frontend and Supabase Edge Functions for the backend.

## Architecture
- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Supabase Edge Functions (Deno)
- **APIs**: OpenAI (GPT-3.5), ElevenLabs (TTS), D-ID (Avatar Animation)
- **Database**: Supabase (for storage and functions)

## Prerequisites
1. Node.js 18+ and npm
2. Supabase CLI
3. API Keys for:
   - OpenAI
   - ElevenLabs
   - D-ID

## Setup Instructions

### 1. Clone and Install Dependencies
```bash
cd talky-toon-buddy-main
npm install
```

### 2. Supabase Setup
```bash
# Install Supabase CLI if not already installed
npm install -g supabase

# Login to Supabase
supabase login

# Link to your Supabase project (or create a new one)
supabase link --project-ref YOUR_PROJECT_REF

# Create storage bucket for audio files
supabase storage create audio --public
```

### 3. Environment Configuration
Create a `.env.local` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 4. Configure API Keys in Supabase
Set the following secrets in your Supabase project:
```bash
# Set OpenAI API key
supabase secrets set OPENAI_API_KEY=your_openai_api_key_here

# Set ElevenLabs API key
supabase secrets set ELEVENLABS_API_KEY=your_elevenlabs_api_key_here

# Set D-ID API key
supabase secrets set DID_API_KEY=your_did_api_key_here
```

### 5. Deploy Supabase Functions
```bash
# Deploy all functions
supabase functions deploy generate-response
supabase functions deploy text-to-speech
supabase functions deploy animate-avatar
supabase functions deploy check-animation-status
```

### 6. Start Development Server
```bash
npm run dev
```

## API Keys Setup

### OpenAI API Key
1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Add it to Supabase secrets as `OPENAI_API_KEY`

### ElevenLabs API Key
1. Go to https://elevenlabs.io/
2. Sign up and get your API key from the profile section
3. Add it to Supabase secrets as `ELEVENLABS_API_KEY`

### D-ID API Key
1. Go to https://www.d-id.com/
2. Sign up and get your API key
3. Add it to Supabase secrets as `DID_API_KEY`

## Usage
1. Open the application in your browser
2. Type a message in the chat input
3. The bot will:
   - Generate an AI response using OpenAI
   - Convert the response to speech using ElevenLabs
   - Create an animated avatar video using D-ID
   - Display the animated response

## Troubleshooting

### Common Issues
1. **API Key Errors**: Make sure all API keys are properly set in Supabase secrets
2. **CORS Errors**: Ensure your Supabase functions have proper CORS headers
3. **Storage Errors**: Make sure the 'audio' bucket exists and is public
4. **Video Not Playing**: Check browser console for video loading errors

### Debug Mode
Enable debug logging by adding to your `.env.local`:
```env
VITE_DEBUG=true
```

## Project Structure
```
src/
├── components/          # React components
│   ├── AvatarDisplay.tsx    # Avatar video display
│   ├── ChatHistory.tsx     # Chat message history
│   └── ChatInput.tsx       # Message input form
├── services/           # API service layer
│   └── botService.ts       # Main bot orchestration
├── pages/              # Page components
│   └── Index.tsx           # Main application page
└── integrations/       # External integrations
    └── supabase/           # Supabase client config

supabase/functions/     # Backend functions
├── generate-response/      # OpenAI integration
├── text-to-speech/        # ElevenLabs TTS
├── animate-avatar/        # D-ID avatar animation
└── check-animation-status/ # Animation status polling
```

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

