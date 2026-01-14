import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Search, Loader2, Sparkles, Shield, Rocket, Users, Lightbulb, TrendingUp, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { analyzeCompany } from "@/lib/api";
import type { FullCompanyReport } from "@/types/api";

// Pillar card component for displaying each analysis section
function PillarCard({
  title,
  icon: Icon,
  color,
  children,
  delay = 0
}: {
  title: string;
  icon: React.ElementType;
  color: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="font-semibold text-foreground">{title}</h3>
        </div>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-5 w-5 text-muted-foreground" />
        )}
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 pb-4"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-2 border-b border-border/50 last:border-0">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-sm text-foreground">{value}</p>
    </div>
  );
}

function ListItems({ items, emptyMessage = "No data available" }: { items: string[]; emptyMessage?: string }) {
  if (!items || items.length === 0) {
    return <p className="text-sm text-muted-foreground italic">{emptyMessage}</p>;
  }
  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2 text-sm text-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function CompanyAnalysis() {
  const [companyName, setCompanyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<FullCompanyReport | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!companyName.trim()) {
      toast({
        title: "Company name required",
        description: "Please enter a company name to analyze",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setReport(null);

    try {
      const result = await analyzeCompany(companyName.trim());
      setReport(result);
      toast({
        title: "Analysis Complete",
        description: `6-pillar analysis for ${result.company_name} is ready`,
      });
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to analyze company. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAnalyze();
    }
  };

  return (
    <PageLayout title="Company Analysis" subtitle="Deep dive into company financials and metrics">
      <div className="space-y-8">
        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Analyze a Company</h2>
              <p className="text-sm text-muted-foreground">Get comprehensive 6-pillar VC-grade analysis</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter company name..."
                className="h-14 pl-12 text-lg bg-secondary border-border focus:border-primary"
                disabled={isLoading}
              />
            </div>
            <Button
              onClick={handleAnalyze}
              disabled={isLoading}
              variant="default"
              size="lg"
              className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Analyze
                </>
              )}
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Quick search:</span>
            {["Stripe", "OpenAI", "Figma", "Notion", "Canva"].map((name) => (
              <button
                key={name}
                onClick={() => setCompanyName(name)}
                disabled={isLoading}
                className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors disabled:opacity-50"
              >
                {name}
              </button>
            ))}
          </div>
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
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
              </div>
              <p className="mt-6 text-lg text-muted-foreground">Conducting 6-pillar analysis...</p>
              <p className="text-sm text-muted-foreground/70">Researching {companyName} across multiple sources</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence mode="wait">
          {report && !isLoading && (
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
                    <span className="gradient-text">{report.company_name}</span> Analysis
                  </h2>
                  <p className="text-muted-foreground">
                    Complete 6-pillar venture capital due diligence report
                  </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-sm font-medium">AI-Generated</span>
                </div>
              </motion.div>

              {/* Pillars Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pillar 1: Strategic Identity */}
                <PillarCard
                  title="Strategic Identity"
                  icon={Shield}
                  color="bg-blue-500/10 text-blue-500"
                  delay={0.1}
                >
                  <InfoItem label="Sub-sector" value={report.strategic_identity.sub_sector} />
                  <InfoItem label="Value Proposition" value={report.strategic_identity.value_proposition} />
                  <InfoItem label="Reach" value={report.strategic_identity.reach} />
                </PillarCard>

                {/* Pillar 2: Financial Footprint */}
                <PillarCard
                  title="Financial Footprint"
                  icon={TrendingUp}
                  color="bg-green-500/10 text-green-500"
                  delay={0.2}
                >
                  <InfoItem label="Funding Velocity" value={report.financial_footprint.funding_velocity} />
                  <InfoItem label="Investor Pedigree" value={report.financial_footprint.investor_pedigree} />
                  <InfoItem label="Burn Estimate" value={report.financial_footprint.burn_estimate} />
                  <div className="mt-3">
                    <p className="text-xs text-muted-foreground mb-2">Traction Milestones</p>
                    <ListItems items={report.financial_footprint.traction_milestones} />
                  </div>
                </PillarCard>

                {/* Pillar 3: Human Capital */}
                <PillarCard
                  title="Human Capital"
                  icon={Users}
                  color="bg-purple-500/10 text-purple-500"
                  delay={0.3}
                >
                  <InfoItem label="Founder-Market Fit" value={report.human_capital.founder_market_fit} />
                  <InfoItem label="Sentiment & Churn" value={report.human_capital.sentiment_churn} />
                  <div className="mt-3">
                    <p className="text-xs text-muted-foreground mb-2">Leadership Gaps</p>
                    <ListItems items={report.human_capital.leadership_gaps} emptyMessage="No significant gaps identified" />
                  </div>
                </PillarCard>

                {/* Pillar 4: Product Moat */}
                <PillarCard
                  title="Product Moat"
                  icon={Lightbulb}
                  color="bg-yellow-500/10 text-yellow-500"
                  delay={0.4}
                >
                  <InfoItem label="IP Audit" value={report.product_moat.ip_audit} />
                  <InfoItem label="Technical USP" value={report.product_moat.technical_usp} />
                  <div className="mt-3">
                    <p className="text-xs text-muted-foreground mb-2">Key Claims</p>
                    <ListItems items={report.product_moat.claims} />
                  </div>
                </PillarCard>

                {/* Pillar 5: Momentum */}
                <PillarCard
                  title="Market Momentum"
                  icon={Rocket}
                  color="bg-orange-500/10 text-orange-500"
                  delay={0.5}
                >
                  <InfoItem label="Partnership Velocity" value={report.momentum.partnership_velocity} />
                  <InfoItem label="Media Sentiment" value={report.momentum.media_sentiment} />
                  <div className="mt-3">
                    <p className="text-xs text-muted-foreground mb-2">Social Proof</p>
                    <ListItems items={report.momentum.social_proof} />
                  </div>
                </PillarCard>

                {/* Pillar 6: Risk Assessment */}
                <PillarCard
                  title="Risk Assessment"
                  icon={AlertTriangle}
                  color="bg-red-500/10 text-red-500"
                  delay={0.6}
                >
                  <InfoItem label="Concentration Risk" value={report.risk_assessment.concentration_risk} />
                  <div className="mt-3">
                    <p className="text-xs text-muted-foreground mb-2">Negative Signals</p>
                    <ListItems items={report.risk_assessment.negative_signals} emptyMessage="No significant red flags identified" />
                  </div>
                </PillarCard>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!report && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-secondary mb-6">
              <Building2 className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No Analysis Yet</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Enter a company name above to get a comprehensive 6-pillar analysis including
              financials, team, product moat, and risk assessment.
            </p>
          </motion.div>
        )}
      </div>
    </PageLayout>
  );
}
