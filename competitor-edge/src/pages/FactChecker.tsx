import { useState, useRef, useCallback } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import { FileCheck, Upload, Loader2, Sparkles, FileText, X, CheckCircle2, XCircle, HelpCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { verifyFacts } from "@/lib/api";
import type { FactCheckResponse, ClaimVerification } from "@/types/api";

// Verdict Badge Component
function VerdictBadge({ verdict }: { verdict: ClaimVerification['verdict'] }) {
  const config = {
    VERIFIED: {
      icon: CheckCircle2,
      label: 'Verified',
      className: 'bg-green-500/10 text-green-500 border-green-500/30',
    },
    INACCURATE: {
      icon: XCircle,
      label: 'Inaccurate',
      className: 'bg-red-500/10 text-red-500 border-red-500/30',
    },
    UNVERIFIABLE: {
      icon: HelpCircle,
      label: 'Unverifiable',
      className: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30',
    },
  };

  const { icon: Icon, label, className } = config[verdict];

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium ${className}`}>
      <Icon className="h-4 w-4" />
      {label}
    </div>
  );
}

// Claim Card Component
function ClaimCard({
  claim,
  index
}: {
  claim: ClaimVerification;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.05 }}
      className="glass-panel rounded-xl p-5"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-sm font-medium text-foreground">
          {index + 1}
        </span>
        <VerdictBadge verdict={claim.verdict} />
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Claim</p>
          <p className="text-foreground font-medium">{claim.claim}</p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground mb-1">Evidence Summary</p>
          <p className="text-sm text-muted-foreground">{claim.evidence_summary}</p>
        </div>

        {claim.sources && claim.sources.length > 0 && (
          <div>
            <p className="text-xs text-muted-foreground mb-2">Sources</p>
            <div className="flex flex-wrap gap-2">
              {claim.sources.map((source, i) => (
                <a
                  key={i}
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="h-3 w-3" />
                  Source {i + 1}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Statistics Summary Component
function StatsSummary({ claims }: { claims: ClaimVerification[] }) {
  const verified = claims.filter(c => c.verdict === 'VERIFIED').length;
  const inaccurate = claims.filter(c => c.verdict === 'INACCURATE').length;
  const unverifiable = claims.filter(c => c.verdict === 'UNVERIFIABLE').length;

  const stats = [
    { label: 'Verified', value: verified, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: 'Inaccurate', value: inaccurate, color: 'text-red-500', bg: 'bg-red-500/10' },
    { label: 'Unverifiable', value: unverifiable, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`${stat.bg} rounded-xl p-4 text-center`}
        >
          <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
          <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}

export default function FactChecker() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<FactCheckResponse | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (selectedFiles: FileList | null) => {
    if (!selectedFiles || selectedFiles.length === 0) return;

    const selectedFile = selectedFiles[0];
    const ext = selectedFile.name.toLowerCase().split('.').pop();

    if (ext !== 'pdf' && ext !== 'pptx') {
      toast({
        title: "Invalid file type",
        description: "Only PDF and PPTX files are supported",
        variant: "destructive",
      });
      return;
    }

    setFile(selectedFile);
    setResult(null);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const removeFile = () => {
    setFile(null);
    setResult(null);
  };

  const handleVerify = async () => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please upload a document to verify",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const response = await verifyFacts(file);
      setResult(response);
      toast({
        title: "Verification Complete",
        description: `Analyzed ${response.claims.length} claims from the document`,
      });
    } catch (error) {
      console.error("Verification error:", error);
      toast({
        title: "Verification Failed",
        description: error instanceof Error ? error.message : "Failed to verify claims. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getSizeString = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <PageLayout title="Fact Checker" subtitle="Verify every claim in your pitch deck with automated fact-checking">
      <div className="space-y-8">
        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <FileCheck className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Claim Verification</h2>
              <p className="text-sm text-muted-foreground">Upload a document to extract and verify all claims</p>
            </div>
          </div>

          {/* Drop Zone */}
          {!file ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-colors ${isDragging
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
                }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.pptx"
                onChange={(e) => handleFileSelect(e.target.files)}
                className="hidden"
              />
              <Upload className={`h-12 w-12 mx-auto mb-4 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
              <p className="text-foreground font-medium mb-2">
                {isDragging ? 'Drop file here' : 'Drop your document here'}
              </p>
              <p className="text-sm text-muted-foreground mb-4">Supports PDF and PPTX</p>
              <Button
                variant="default"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
              >
                Browse Files
              </Button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{file.name}</p>
                  <p className="text-sm text-muted-foreground">{getSizeString(file.size)}</p>
                </div>
                <button
                  onClick={removeFile}
                  disabled={isLoading}
                  className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors disabled:opacity-50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <Button
                onClick={handleVerify}
                disabled={isLoading}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Verifying claims...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Verify All Claims
                  </>
                )}
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Loading State */}
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative">
                <div className="h-20 w-20 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <FileCheck className="h-8 w-8 text-primary" />
                </div>
              </div>
              <p className="mt-6 text-lg text-muted-foreground">Extracting and verifying claims...</p>
              <p className="text-sm text-muted-foreground/70">This may take a few moments</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence mode="wait">
          {result && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    <span className="gradient-text">Verification Results</span>
                  </h2>
                  <p className="text-muted-foreground">
                    {result.filename} • {result.claims.length} claims analyzed
                  </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-sm font-medium">AI-Verified</span>
                </div>
              </motion.div>

              {/* Statistics */}
              <StatsSummary claims={result.claims} />

              {/* Claims List */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Claim Analysis</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {result.claims.map((claim, index) => (
                    <ClaimCard key={index} claim={claim} index={index} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!result && !isLoading && !file && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-secondary mb-6">
              <FileCheck className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No Document Uploaded</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Upload a pitch deck or document above to automatically extract and verify
              all factual claims with evidence and source links.
            </p>
          </motion.div>
        )}
      </div>
    </PageLayout>
  );
}
