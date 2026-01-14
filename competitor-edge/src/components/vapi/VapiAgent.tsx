// src/components/vapi/VapiAgent.tsx
import { useState, useEffect, useRef } from "react";
import Vapi from "@vapi-ai/web";
import { Mic, MicOff, Phone, PhoneOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const API_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY;
const ASSISTANT_ID = import.meta.env.VITE_VAPI_ASSISTANT_ID;

interface TranscriptMessage {
  role: "assistant" | "user";
  content: string;
}

interface VapiAgentProps {
  callActive: boolean;
  onEndCall: (callId: string | null) => void;
  onCallUpdate?: (callId: string) => void;
}

export function VapiAgent({ callActive, onEndCall, onCallUpdate }: VapiAgentProps) {
  const [transcript, setTranscript] = useState<TranscriptMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);

  const vapiRef = useRef<Vapi | null>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const callStartedRef = useRef(false);
  const callIdRef = useRef<string | null>(null);

  // Initialize Vapi when component mounts
  useEffect(() => {
    if (!vapiRef.current && API_KEY) {
      try {
        console.log("Initializing Vapi client...");
        vapiRef.current = new Vapi(API_KEY);

        vapiRef.current.on("speech-start", () => {
          console.log("Speech started");
          setIsSpeaking(true);
        });

        vapiRef.current.on("speech-end", () => {
          console.log("Speech ended");
          setIsSpeaking(false);
        });

        vapiRef.current.on("call-start", () => {
          console.log("Call started successfully");
          callStartedRef.current = true;
        });

        vapiRef.current.on("call-end", () => {
          console.log("Call ended, call ID:", callIdRef.current);
          callStartedRef.current = false;
          onEndCall(callIdRef.current);
          callIdRef.current = null;
        });

        vapiRef.current.on("volume-level", (volume: number) => {
          setVolumeLevel(volume);
        });

        vapiRef.current.on("message", (message: any) => {
          if (message.type === "transcript" && message.transcriptType === "final") {
            console.log("Transcript received:", message);
            const newMessage: TranscriptMessage = {
              role: message.role,
              content: message.transcript,
            };
            setTranscript((prev) => [...prev, newMessage]);
          }
        });

        vapiRef.current.on("error", (e: any) => {
          console.error("Vapi error:", e);
          setError(e.message || "An error occurred with the voice agent");
          if (!callStartedRef.current) {
            setTimeout(() => onEndCall(null), 3000);
          }
        });

        setIsInitialized(true);
        console.log("Vapi client initialized");
      } catch (err: any) {
        console.error("Failed to initialize Vapi:", err);
        setError(`Failed to initialize voice agent: ${err.message}`);
        setTimeout(() => onEndCall(null), 3000);
      }
    }

    return () => {
      if (vapiRef.current && callStartedRef.current) {
        vapiRef.current.stop();
      }
    };
  }, [onEndCall]);

  // Start call when component mounts if callActive is true
  useEffect(() => {
    if (callActive && isInitialized && vapiRef.current && !callStartedRef.current) {
      console.log("Call is active, attempting to start call");
      startCall();
    }
  }, [callActive, isInitialized]);

  // Auto scroll transcript
  useEffect(() => {
    if (transcriptRef.current && transcript.length > 0) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [transcript]);

  const startCall = async () => {
    if (!vapiRef.current) {
      setError("Voice agent not initialized");
      return;
    }

    if (!ASSISTANT_ID) {
      setError("Missing assistant ID configuration");
      setTimeout(() => onEndCall(null), 3000);
      return;
    }

    try {
      console.log("Starting call with assistant ID:", ASSISTANT_ID);
      setError(null);
      callIdRef.current = null;

      const callResponse = await vapiRef.current.start(ASSISTANT_ID);
      console.log("Call initiated successfully", callResponse);

      if (callResponse && callResponse.id) {
        callIdRef.current = callResponse.id;
        console.log("Call ID stored:", callResponse.id);
        if (onCallUpdate) {
          onCallUpdate(callResponse.id);
        }
      }
    } catch (err: any) {
      console.error("Failed to start call:", err);
      setError(`Failed to start call: ${err.message}`);
      setTimeout(() => onEndCall(null), 3000);
    }
  };

  return (
    <div className="w-full flex flex-col items-center space-y-6">
      {/* Voice Status Indicators */}
      <div className="flex justify-center items-center gap-8 w-full">
        {/* AI Assistant */}
        <div className="flex flex-col items-center">
          <motion.div
            animate={{
              scale: isSpeaking ? [1, 1.1, 1] : 1,
              boxShadow: isSpeaking 
                ? "0 0 30px rgba(59, 130, 246, 0.6)" 
                : "0 0 0px rgba(59, 130, 246, 0)",
            }}
            transition={{ duration: 0.3, repeat: isSpeaking ? Infinity : 0 }}
            className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary"
          >
            <Mic className={`h-8 w-8 ${isSpeaking ? 'text-primary' : 'text-muted-foreground'}`} />
          </motion.div>
          <span className="text-sm text-primary font-medium mt-2">AI Investor</span>
        </div>

        {/* Wave Visualizer */}
        <div className="flex-1 max-w-xs h-16 flex items-center justify-center gap-1">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{
                height: isSpeaking ? Math.random() * 40 + 10 : 4,
              }}
              transition={{ duration: 0.1 }}
              className="w-1 bg-primary/60 rounded-full"
              style={{ height: 4 }}
            />
          ))}
        </div>

        {/* User */}
        <div className="flex flex-col items-center">
          <motion.div
            animate={{
              scale: !isSpeaking && volumeLevel > 0.1 ? [1, 1.1, 1] : 1,
              boxShadow: !isSpeaking && volumeLevel > 0.1
                ? "0 0 30px rgba(34, 197, 94, 0.6)"
                : "0 0 0px rgba(34, 197, 94, 0)",
            }}
            transition={{ duration: 0.3 }}
            className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center border-2 border-green-500"
          >
            <Mic className={`h-8 w-8 ${!isSpeaking ? 'text-green-500' : 'text-muted-foreground'}`} />
          </motion.div>
          <span className="text-sm text-green-500 font-medium mt-2">You</span>
        </div>
      </div>

      {/* Transcript */}
      <div 
        ref={transcriptRef}
        className="w-full max-h-80 overflow-y-auto glass-panel rounded-xl p-4 space-y-3"
      >
        {transcript.length === 0 ? (
          <p className="text-muted-foreground text-center italic">
            {error ? "Error connecting to voice agent" : "Waiting for conversation to begin..."}
          </p>
        ) : (
          <AnimatePresence>
            {transcript.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-3 rounded-lg ${
                  message.role === "assistant"
                    ? "bg-primary/10 border-l-4 border-primary"
                    : "bg-green-500/10 border-l-4 border-green-500"
                }`}
              >
                <div className="font-semibold text-sm mb-1">
                  {message.role === "assistant" ? (
                    <span className="text-primary">AI Investor</span>
                  ) : (
                    <span className="text-green-500">You</span>
                  )}
                </div>
                <div className={message.role === "assistant" ? "text-foreground" : "text-foreground"}>
                  {message.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="w-full p-3 bg-destructive/10 border-l-4 border-destructive rounded-lg text-destructive">
          Error: {error}
        </div>
      )}
    </div>
  );
}

export default VapiAgent;
