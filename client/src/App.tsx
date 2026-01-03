import { useState } from "react";
import { Box, Typography } from "@mui/material";
import RecordButton from "./components/RecordButton";
import List from "./components/List";
import { useMediaRecorder } from "./hooks/useMediaRecorder";
import { useSocket } from "./hooks/useSocket";
import type { Transcript } from "./types/transcript";

function App() {
  const [transcripts, setTranscripts] = useState<Transcript[]>([]);

  const { sendAudio } = useSocket({
    onConversion: (transcript: Transcript) => {
      setTranscripts((prev) => {
        // Find the index of the most recent matching transcript that's still translating
        let matchingIndex = -1;
        for (let i = prev.length - 1; i >= 0; i--) {
          const item = prev[i];
          if (
            item.original === transcript.original &&
            item.translated === "Translating..."
          ) {
            matchingIndex = i;
            break;
          }
        }
        if (matchingIndex === -1) return prev;
        return prev.map((item, index) =>
          index === matchingIndex ? { ...transcript, id: item.id } : item
        );
      });
    },
  });

  const { startRecording, stopRecording } = useMediaRecorder({
    onAudioChunk: (audio: Blob) => {
      // const sampleText = "Audio blob";
      const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      setTranscripts((prev) => [
        ...prev,
        { id, original: "Listening...", translated: "Translating..." },
      ]);
      sendAudio(audio);
    },
  });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        minHeight: "100vh",
        width: "100%",
        padding: { xs: "2rem 1rem", sm: "3rem 2rem" },
        gap: "2rem",
        position: "relative",
        overflow: "auto",
        "&::before": {
          content: '""',
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 25%, rgba(240, 147, 251, 0.1) 50%, rgba(79, 172, 254, 0.1) 75%, rgba(0, 242, 254, 0.1) 100%)",
          zIndex: 0,
          pointerEvents: "none",
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          marginTop: { xs: "1rem", sm: "2rem" },
        }}
      >
        <Typography
          variant="h1"
          sx={{
            background:
              "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4rem" },
            fontWeight: 700,
            letterSpacing: "-0.02em",
            marginBottom: "0.5rem",
            textShadow: "0 4px 20px rgba(102, 126, 234, 0.3)",
            animation: "fadeInDown 0.8s ease-out",
          }}
        >
          Voice Translator
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            color: "rgba(255, 255, 255, 0.8)",
            fontSize: { xs: "0.9rem", sm: "1.1rem" },
            fontWeight: 300,
            marginTop: "0.5rem",
            animation: "fadeInUp 0.8s ease-out 0.2s both",
          }}
        >
          Speak naturally, translate instantly
        </Typography>
      </Box>
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          animation: "fadeInUp 0.8s ease-out 0.4s both",
        }}
      >
        <RecordButton
          startRecording={startRecording}
          stopRecording={stopRecording}
        />
      </Box>
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "800px",
          animation: "fadeInUp 0.8s ease-out 0.6s both",
        }}
      >
        <List transcripts={transcripts} />
      </Box>
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </Box>
  );
}

export default App;
