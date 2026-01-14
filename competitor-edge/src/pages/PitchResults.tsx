// src/pages/PitchResults.tsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import { Mic, Loader2, Sparkles, RefreshCw, ArrowLeft, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface CallAnalysis {
  success: boolean;
  call: {
    id: string;
    status: string;
    startedAt: string;
    endedAt: string;
    duration?: number;
    transcript?: string;
    recordingUrl?: string;
  };
  analysis: {
    score: number | null;
    productPitched: string;
    strengths: string;
    improvements: string;
    summary?: string;
  } | null;
}

export default function PitchResults() {
  const { callId } = useParams<{ callId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [analysis, setAnalysis] = useState<CallAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchAnalysis = async (showRefreshToast = false) => {
    if (!callId) return;
    
    if (showRefreshToast) {
      setIsRefreshing(true);
    }
    
    try {
      const response = await fetch(`http://localhost:8080/api/calls/${callId}`);
      
      if (!response.ok) {
        throw new Error("Failed to fetch analysis");
      }
      
      const data = await response.json();
      setAnalysis(data);
      setError(null);
      
      if (showRefreshToast) {
        toast({
          title: "Refreshed",
          description: data.analysis?.score ? "Analysis updated!" : "Still processing...",
        });
      }
    } catch (err) {
      console.error("Error fetching analysis:", err);
      setError("Failed to load analysis. Please try again.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAnalysis();
  }, [callId]);

  // Calculate duration
  const getDuration = () => {
    if (!analysis?.call?.startedAt || !analysis?.call?.endedAt) return null;
    const start = new Date(analysis.call.startedAt).getTime();
    const end = new Date(analysis.call.endedAt).getTime();
    return Math.round((end - start) / 1000);
  };

  const duration = getDuration();

  if (isLoading) {
    return (
      <PageLayout title="Pitch Results" subtitle="Loading your pitch analysis...">
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="h-16 w-16 text-primary animate-spin mb-6" />
          <h2 className="text-xl font-semibold text-foreground">Loading Analysis...</h2>
        </div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout title="Pitch Results" subtitle="Error loading results">
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-destructive text-6xl mb-6">!</div>
          <h2 className="text-xl font-semibold text-foreground mb-4">{error}</h2>
          <div className="flex gap-4">
            <Button onClick={() => fetchAnalysis()} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button onClick={() => navigate("/voice-pitch")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              New Pitch
            </Button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout 
      title="Pitch Results" 
      subtitle={`Call ID: ${callId}`}
    >
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Header with Refresh Button */}
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/voice-pitch")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Pitch
          </Button>
          <Button 
            variant="outline" 
            onClick={() => fetchAnalysis(true)}
            disabled={isRefreshing}
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh Analysis'}
          </Button>
        </div>

        {/* Main Results Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-2xl p-8"
        >
          {/* Header */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Pitch Complete!</h2>
          </div>

          {/* Score Section */}
          {analysis?.analysis?.score ? (
            <div className="text-center mb-8">
              <div className="text-7xl font-bold gradient-text mb-2">
                {analysis.analysis.score}/10
              </div>
              <p className="text-muted-foreground flex items-center justify-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Overall Score
              </p>
            </div>
          ) : (
            <div className="text-center mb-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-foreground font-medium">
                ✅ Pitch recorded successfully!
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Detailed AI scoring requires a complete pitch with feedback. Review your transcript and recording below.
              </p>
            </div>
          )}

          {/* Call Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-secondary/30 rounded-lg p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <p className="font-semibold text-foreground capitalize">{analysis?.call?.status || 'N/A'}</p>
            </div>
            <div className="bg-secondary/30 rounded-lg p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Duration</p>
              <p className="font-semibold text-foreground">{duration ? `${duration}s` : 'N/A'}</p>
            </div>
            <div className="bg-secondary/30 rounded-lg p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">Date</p>
              <p className="font-semibold text-foreground text-sm">
                {analysis?.call?.startedAt 
                  ? new Date(analysis.call.startedAt).toLocaleDateString() 
                  : 'N/A'}
              </p>
            </div>
          </div>

          {/* Recording */}
          {analysis?.call?.recordingUrl && (
            <div className="mb-6">
              <h4 className="font-semibold text-foreground mb-3">🎙️ Recording</h4>
              <audio 
                controls 
                className="w-full rounded-lg"
                src={analysis.call.recordingUrl}
              >
                Your browser does not support audio playback.
              </audio>
            </div>
          )}

          {/* Transcript */}
          {analysis?.call?.transcript && (
            <div className="mb-6">
              <h4 className="font-semibold text-foreground mb-3">📝 Conversation Transcript</h4>
              <div className="bg-secondary/30 rounded-lg p-4 max-h-72 overflow-y-auto">
                {analysis.call.transcript.split('\n').map((line, i) => {
                  const isAI = line.startsWith('AI:');
                  const isUser = line.startsWith('User:');
                  return (
                    <p 
                      key={i} 
                      className={`mb-2 text-sm ${
                        isAI ? 'text-primary' : isUser ? 'text-green-400' : 'text-muted-foreground'
                      }`}
                    >
                      {line}
                    </p>
                  );
                })}
              </div>
            </div>
          )}

          {/* Product Pitched */}
          {analysis?.analysis?.productPitched && analysis.analysis.productPitched !== 'Unknown' && (
            <div className="text-center mb-6">
              <span className="text-muted-foreground">Product Pitched: </span>
              <span className="font-semibold text-foreground">{analysis.analysis.productPitched}</span>
            </div>
          )}

          {/* Summary */}
          {analysis?.analysis?.summary && (
            <div className="bg-secondary/50 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-foreground mb-2">📊 Summary</h4>
              <p className="text-muted-foreground text-sm">{analysis.analysis.summary}</p>
            </div>
          )}

          {/* Strengths */}
          {analysis?.analysis?.strengths && analysis.analysis.strengths.length > 0 && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-green-500 mb-2">💪 Strengths</h4>
              <p className="text-foreground text-sm">{analysis.analysis.strengths}</p>
            </div>
          )}

          {/* Improvements */}
          {analysis?.analysis?.improvements && analysis.analysis.improvements.length > 0 && (
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-yellow-500 mb-2">🎯 Areas to Improve</h4>
              <p className="text-foreground text-sm">{analysis.analysis.improvements}</p>
            </div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          <Button
            size="lg"
            onClick={() => navigate("/voice-pitch")}
            className="h-12 px-8"
          >
            <Mic className="mr-2 h-5 w-5" />
            Practice Again
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}
