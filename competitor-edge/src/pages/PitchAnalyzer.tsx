import { useState, useRef, useCallback } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Upload, Loader2, Sparkles, FileText, X, Check, Star, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { auditDeck } from "@/lib/api";
import type { DeckAuditResponse, DeckAuditItem } from "@/types/api";

// File Item Component
function FileItem({
  file,
  onRemove
}: {
  file: File;
  onRemove: () => void;
}) {
  const getSizeString = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <FileText className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
        <p className="text-xs text-muted-foreground">{getSizeString(file.size)}</p>
      </div>
      <button
        onClick={onRemove}
        className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

// Audit Result Card Component
function AuditResultCard({
  item,
  index
}: {
  item: DeckAuditItem;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className="glass-panel rounded-xl overflow-hidden"
    >
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Star className="h-5 w-5" />
          </div>
          <h4 className="text-lg font-semibold text-foreground">{item.startup_name}</h4>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div>
          <h5 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            Audit Results
          </h5>
          <div className="text-sm text-muted-foreground whitespace-pre-wrap bg-secondary/30 rounded-lg p-3">
            {item.audit_results}
          </div>
        </div>
        <div>
          <h5 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
            Market Intelligence
          </h5>
          <div className="text-sm text-muted-foreground prose prose-sm prose-invert max-w-none bg-secondary/30 rounded-lg p-3">
            {item.market_intel}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PitchAnalyzer() {
  const [files, setFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DeckAuditResponse | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    const validFiles: File[] = [];
    const invalidFiles: string[] = [];

    Array.from(selectedFiles).forEach((file) => {
      const ext = file.name.toLowerCase().split('.').pop();
      if (ext === 'pdf' || ext === 'pptx') {
        validFiles.push(file);
      } else {
        invalidFiles.push(file.name);
      }
    });

    if (invalidFiles.length > 0) {
      toast({
        title: "Invalid file type",
        description: `Only PDF and PPTX files are supported. Skipped: ${invalidFiles.join(', ')}`,
        variant: "destructive",
      });
    }

    if (validFiles.length > 0) {
      setFiles((prev) => [...prev, ...validFiles]);
      setResult(null);
    }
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

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAudit = async () => {
    if (files.length === 0) {
      toast({
        title: "No files selected",
        description: "Please upload at least one pitch deck to analyze",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const response = await auditDeck(files);
      setResult(response);
      toast({
        title: "Audit Complete",
        description: `Successfully analyzed ${response.final_analyses.length} pitch deck(s)`,
      });
    } catch (error) {
      console.error("Audit error:", error);
      toast({
        title: "Audit Failed",
        description: error instanceof Error ? error.message : "Failed to audit pitch decks. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearAll = () => {
    setFiles([]);
    setResult(null);
  };

  return (
    <PageLayout title="Pitch Analyzer" subtitle="Real-time AI investor simulation with live feedback">
      <div className="space-y-8">
        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Mic className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Pitch Deck Auditor</h2>
              <p className="text-sm text-muted-foreground">Upload your pitch deck(s) for VC-grade audit analysis</p>
            </div>
          </div>

          {/* Drop Zone */}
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
              multiple
              onChange={(e) => handleFileSelect(e.target.files)}
              className="hidden"
            />
            <Upload className={`h-12 w-12 mx-auto mb-4 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
            <p className="text-foreground font-medium mb-2">
              {isDragging ? 'Drop files here' : 'Drop your pitch deck here'}
            </p>
            <p className="text-sm text-muted-foreground mb-4">Supports PDF and PPTX • Multiple files allowed</p>
            <Button
              variant="default"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
            >
              Browse Files
            </Button>
          </div>

          {/* Selected Files */}
          <AnimatePresence mode="popLayout">
            {files.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium text-foreground">
                    {files.length} file{files.length > 1 ? 's' : ''} selected
                  </p>
                  <button
                    onClick={clearAll}
                    className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                    disabled={isLoading}
                  >
                    Clear all
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {files.map((file, index) => (
                    <FileItem
                      key={`${file.name}-${index}`}
                      file={file}
                      onRemove={() => removeFile(index)}
                    />
                  ))}
                </div>
                <Button
                  onClick={handleAudit}
                  disabled={isLoading}
                  className="w-full mt-4 h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Auditing {files.length} deck{files.length > 1 ? 's' : ''}...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Start VC Audit
                    </>
                  )}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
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
                  <Mic className="h-8 w-8 text-primary" />
                </div>
              </div>
              <p className="mt-6 text-lg text-muted-foreground">Auditing pitch decks...</p>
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
                className="flex items-center justify-between"
              >
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    <span className="gradient-text">Audit Results</span>
                  </h2>
                  <p className="text-muted-foreground">
                    Analyzed {result.final_analyses.length} pitch deck{result.final_analyses.length > 1 ? 's' : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-sm font-medium">AI-Generated</span>
                </div>
              </motion.div>

              {/* Comparative Report */}
              {result.comparative_report && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-panel rounded-xl p-6"
                >
                  <h3 className="text-lg font-semibold text-foreground mb-3">Comparative Analysis</h3>
                  <div className="text-muted-foreground prose prose-sm prose-invert max-w-none">
                    {result.comparative_report}
                  </div>
                </motion.div>
              )}

              {/* Individual Analyses */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Individual Deck Audits</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {result.final_analyses.map((item, index) => (
                    <AuditResultCard key={index} item={item} index={index} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!result && !isLoading && files.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-secondary mb-6">
              <Mic className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No Decks Uploaded</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Upload one or more pitch decks above to receive a comprehensive VC-grade audit
              with investment readiness scores and market intelligence.
            </p>
          </motion.div>
        )}
      </div>
    </PageLayout>
  );
}
