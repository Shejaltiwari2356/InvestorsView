// src/pages/VoicePitch.tsx
import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Phone, PhoneOff, Loader2, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import VapiAgent from "@/components/vapi/VapiAgent";

// Timer Component
function PitchTimer({ isActive, onComplete }: { isActive: boolean; onComplete: () => void }) {
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, onComplete]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isLow = timeLeft <= 10;

  return (
    <motion.div
      animate={{ scale: isLow ? [1, 1.05, 1] : 1 }}
      transition={{ duration: 0.5, repeat: isLow ? Infinity : 0 }}
      className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-lg font-bold ${
        isLow 
          ? 'bg-destructive/20 text-destructive border border-destructive' 
          : 'bg-secondary text-foreground border border-border'
      }`}
    >
      <Clock className="h-5 w-5" />
      {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
    </motion.div>
  );
}

export default function VoicePitch() {
  const [callState, setCallState] = useState<'idle' | 'loading' | 'active'>('idle');
  const currentCallIdRef = useRef<string | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const startCall = () => {
    setCallState('loading');
    // Small delay to show loading state
    setTimeout(() => {
      setCallState('active');
    }, 2000);
  };

  const handleEndCall = useCallback((endedCallId: string | null) => {
    console.log("Call ended with ID:", endedCallId);
    
    const finalCallId = endedCallId || currentCallIdRef.current;
    
    if (finalCallId) {
      toast({
        title: "Pitch Complete!",
        description: "Redirecting to your results...",
      });
      
      // Small delay before redirect to let the toast show
      setTimeout(() => {
        navigate(`/voice-pitch/${finalCallId}`);
      }, 1500);
    } else {
      setCallState('idle');
      toast({
        title: "Call Ended",
        description: "No call ID found. Please try again.",
        variant: "destructive",
      });
    }
  }, [toast, navigate]);

  const handleCallUpdate = useCallback((newCallId: string) => {
    currentCallIdRef.current = newCallId;
  }, []);

  const handleTimerComplete = () => {
    toast({
      title: "Time's Up!",
      description: "Your 60 seconds are up. Wrapping up the pitch...",
    });
  };

  return (
    <PageLayout 
      title="Voice Pitch Practice" 
      subtitle="Practice your startup pitch with an AI investor judge"
    >
      <div className="space-y-8 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {/* Idle State - Start Button */}
          {callState === 'idle' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-panel rounded-2xl p-12 text-center"
            >
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    boxShadow: [
                      "0 0 0px rgba(59, 130, 246, 0)",
                      "0 0 40px rgba(59, 130, 246, 0.4)",
                      "0 0 0px rgba(59, 130, 246, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-6"
                >
                  <Mic className="h-12 w-12 text-primary" />
                </motion.div>
                
                <h2 className="text-2xl font-bold text-foreground mb-2">Ready to Pitch?</h2>
                <p className="text-muted-foreground mb-6 max-w-md">
                  You'll have 60 seconds to pitch your startup to our AI investor. 
                  They'll ask questions and give you real-time feedback.
                </p>

                <div className="bg-secondary/50 rounded-lg p-4 mb-6 text-left max-w-md">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary" />
                    How it works:
                  </h4>
                  <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                    <li>Click "Start Pitch" to connect with the AI investor</li>
                    <li>Pitch your startup idea in 60 seconds</li>
                    <li>Answer follow-up questions</li>
                    <li>Get scored on your pitch (1-10)</li>
                  </ol>
                </div>

                <Button
                  size="lg"
                  onClick={startCall}
                  className="h-14 px-8 text-lg bg-primary hover:bg-primary/90"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Start Pitch
                </Button>
              </div>
            </motion.div>
          )}

          {/* Loading State */}
          {callState === 'loading' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass-panel rounded-2xl p-12 text-center"
            >
              <div className="flex flex-col items-center">
                <Loader2 className="h-16 w-16 text-primary animate-spin mb-6" />
                <h2 className="text-xl font-semibold text-foreground mb-2">Connecting...</h2>
                <p className="text-muted-foreground">Preparing your AI investor judge</p>
              </div>
            </motion.div>
          )}

          {/* Active Call State */}
          {callState === 'active' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Timer */}
              <div className="flex justify-center">
                <PitchTimer isActive={true} onComplete={handleTimerComplete} />
              </div>

              {/* Vapi Agent */}
              <div className="glass-panel rounded-2xl p-6">
                <VapiAgent
                  callActive={true}
                  onEndCall={handleEndCall}
                  onCallUpdate={handleCallUpdate}
                />
              </div>

              {/* End Call Button */}
              <div className="flex justify-center">
                <Button
                  size="lg"
                  variant="destructive"
                  onClick={() => handleEndCall(currentCallIdRef.current)}
                  className="h-12 px-6"
                >
                  <PhoneOff className="mr-2 h-5 w-5" />
                  End Pitch & See Results
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageLayout>
  );
}
