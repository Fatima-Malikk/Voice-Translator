# 🎤 Voice Translator

A real-time voice translation application that records user voice input and translates spoken sentences using OpenAI's Whisper API for transcription and GPT-4 for translation. Built with React, TypeScript, and Socket.io for seamless real-time communication.

## ✨ Features

- **Real-time Voice Recording**: Capture audio using the browser's MediaRecorder API
- **Live Translation**: Get instant translations of your spoken words
- **Real-time Communication**: Socket.io-based bidirectional communication
- **Error Handling**: Robust error handling with automatic reconnection

## 🛠️ Tech Stack

### Frontend
- **React** + **TypeScript** - Modern UI framework with type safety
- **Material-UI (MUI)** - Component library for beautiful UI
- **Socket.io Client** - Real-time bidirectional communication
- **MediaRecorder API** - Browser-native audio recording

### Backend
- **Node.js** - Server runtime
- **Express** - Web framework
- **Socket.io** - Real-time communication server
- **OpenAI API** - Whisper for transcription and GPT-4 for translation

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **OpenAI API Key** (Get one from [OpenAI Platform](https://platform.openai.com/))

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/Fatima-Malikk/Voice-Translator.git
cd voice-translator
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd server
touch .env
```

Add your OpenAI API key to the `.env` file:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

## 🎯 Usage

### Starting the Application

1. **Start the Backend Server**

   ```bash
   cd server
   npm start
   ```

   The server will start on `http://localhost:3000`

2. **Start the Frontend Development Server**

   ```bash
   cd client
   npm run dev
   ```

   The client will start on `http://localhost:5173`

### Using the Application

1. **Open your browser** and navigate to `http://localhost:5173`
2. **Click the "Record" button** to start recording your voice
3. **Speak clearly** into your microphone
4. **Click the "Stop" button** to stop recording and send the audio for processing
5. **View the translation** in real-time as it appears on the screen

## 🏗️ Architecture

### How It Works

1. **Audio Capture**: The frontend uses the MediaRecorder API to capture audio from the user's microphone
2. **Audio Transmission**: Audio chunks are converted to ArrayBuffer and sent to the server via Socket.io
3. **Transcription**: The server receives the audio, saves it temporarily, and sends it to OpenAI's Whisper API for transcription
4. **Translation**: The transcribed text is then sent to OpenAI's GPT-4 model for translation
5. **Real-time Updates**: The translated result is sent back to the client via Socket.io and displayed in the UI

### Project Structure

```
voice-translator/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── types/          # TypeScript type definitions
│   │   └── App.tsx         # Main application component
│   └── package.json
├── server/                 # Backend Node.js server
│   ├── index.js            # Main server file
│   ├── .env                # Environment variables
│   └── package.json
└── README.md
```

## 📝 Notes

- **MediaRecorder API**: Used for browser-native audio capture
- **Socket.io**: Enables real-time bidirectional communication between client and server
- **OpenAI API**: Requires a paid API key for transcription and translation services
- **Material-UI**: Provides the component library for the user interface
- **Temporary Files**: Audio files are temporarily saved to disk during processing and automatically cleaned up

## ⚠️ Trade-offs & Limitations

### Current Limitations

- **Single User Session**: Designed for single-user sessions per browser (multiple users would require session management)
- **One Transcript per Recording**: Each audio recording produces one transcript (no continuous streaming)
- **File-based Processing**: Audio recordings are saved to temporary files (could be optimized with in-memory streaming)
- **API Costs**: Uses OpenAI's paid API (free tier has rate limits)
- **Error Handling**: Basic error handling implemented (can be enhanced for production use)

### Future Improvements

- Implement in-memory audio streaming to avoid temporary file creation
- Add support for multiple languages and language selection
- Add user session management for multi-user support
- Implement continuous audio streaming for real-time transcription
- Add robust error handling and retry mechanisms
- Implement audio quality settings and format options

**Note**: Make sure you have a valid OpenAI API key with sufficient credits before running the application.
