# Youth Chatbot UI

A modern, accessible mental wellness chatbot built with React and Flask, designed specifically for youth mental health support.

## Features

- 🤖 AI-powered chatbot using Google's Gemini API
- 📝 Mood tracking and journaling
- 🧘‍♀️ Breathing exercises and mindfulness tools
- 🎮 Gamification with points and streaks
- 🌙 Multiple themes (light, dark, bubble)
- 📱 Responsive design
- 🔒 Encrypted data storage
- 🎯 Quiz widgets for mental health awareness

## Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Zustand (state management)

**Backend:**
- Flask
- SQLite
- Google Generative AI (Gemini)
- Cryptography (Fernet encryption)

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- Google API key for Gemini

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - macOS/Linux: `source venv/bin/activate`

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Set up environment variables:
   - Copy `env.template` to `.env`
   - Generate a Fernet key:
     ```bash
     python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
     ```
   - Get your Google API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Update `.env` with your keys

6. Run the backend server:
   ```bash
   python app.py
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the project root:
   ```bash
   cd ..
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## API Endpoints

- `GET /health` - Health check
- `GET /resources` - Mental health resources
- `POST /chat` - Send message to chatbot
- `POST /mood` - Log mood entry
- `GET /history/<user_id>` - Get chat history

## Usage

1. Start both the backend and frontend servers
2. Open your browser to `http://localhost:5173`
3. Start chatting with Navi, the AI assistant
4. Use the journal widget to track your mood
5. Try the breathing exercises and quiz widgets

## Security

- All user data is encrypted using Fernet encryption
- User conversations and mood logs are stored securely
- No personal data is shared with third parties

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details# youth
