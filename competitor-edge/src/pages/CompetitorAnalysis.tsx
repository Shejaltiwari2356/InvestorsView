import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Users, TrendingUp, BarChart3, Loader2, Sparkles, Building2, Shield, Rocket, AlertTriangle, Lightbulb, ChevronDown, ChevronUp } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { discoverCompetitors } from "@/lib/api";
import type { CompetitorDiscoveryResponse, FullCompanyReport } from "@/types/api";

// Pillar Card for each competitor's analysis
function PillarCard({
  title,
  icon: Icon,
  color,
  children,
  defaultExpanded = false
}: {
  title: string;
  icon: React.ElementType;
  color: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="border border-border/50 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-3 hover:bg-secondary/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <div className={`flex h-7 w-7 items-center justify-center rounded-md ${color}`}>
            <Icon className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium text-foreground">{title}</span>
        </div>
        {isExpanded ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-3 pb-3"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-1.5">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm text-foreground">{value}</p>
    </div>
  );
}

function ListItems({ items, emptyMessage = "No data" }: { items: string[]; emptyMessage?: string }) {
  if (!items || items.length === 0) {
    return <p className="text-xs text-muted-foreground italic">{emptyMessage}</p>;
  }
  return (
    <ul className="space-y-1">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2 text-xs text-foreground">
          <span className="h-1 w-1 rounded-full bg-primary mt-1.5 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

// Full Competitor Report Card
function CompetitorReportCard({
  report,
  index
}: {
  report: FullCompanyReport;
  index: number;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className="glass-panel rounded-xl overflow-hidden"
    >
      {/* Header */}
      <div className="p-5 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              #{index + 1}
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground">{report.company_name}</h4>
              <p className="text-sm text-muted-foreground">{report.strategic_identity.sub_sector}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-muted-foreground"
          >
            {isExpanded ? 'Collapse' : 'Expand'}
            {isExpanded ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />}
          </Button>
        </div>

        {/* Quick summary - always visible */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-2 rounded-lg bg-secondary/50 text-center">
            <p className="text-xs text-muted-foreground">Funding</p>
            <p className="text-sm font-medium text-foreground truncate">{report.financial_footprint.funding_velocity || 'N/A'}</p>
          </div>
          <div className="p-2 rounded-lg bg-secondary/50 text-center">
            <p className="text-xs text-muted-foreground">Reach</p>
            <p className="text-sm font-medium text-foreground truncate">{report.strategic_identity.reach || 'N/A'}</p>
          </div>
          <div className="p-2 rounded-lg bg-secondary/50 text-center">
            <p className="text-xs text-muted-foreground">Investors</p>
            <p className="text-sm font-medium text-foreground truncate">{report.financial_footprint.investor_pedigree || 'N/A'}</p>
          </div>
          <div className="p-2 rounded-lg bg-secondary/50 text-center">
            <p className="text-xs text-muted-foreground">Moat</p>
            <p className="text-sm font-medium text-foreground truncate">{report.product_moat.ip_audit || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="p-5 space-y-3"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <PillarCard
                title="Strategic Identity"
                icon={Shield}
                color="bg-blue-500/10 text-blue-500"
                defaultExpanded={true}
              >
                <InfoItem label="Value Proposition" value={report.strategic_identity.value_proposition} />
                <InfoItem label="Reach" value={report.strategic_identity.reach} />
              </PillarCard>

              <PillarCard
                title="Financial Footprint"
                icon={TrendingUp}
                color="bg-green-500/10 text-green-500"
              >
                <InfoItem label="Funding Velocity" value={report.financial_footprint.funding_velocity} />
                <InfoItem label="Investor Pedigree" value={report.financial_footprint.investor_pedigree} />
                <InfoItem label="Burn Estimate" value={report.financial_footprint.burn_estimate} />
              </PillarCard>

              <PillarCard
                title="Human Capital"
                icon={Users}
                color="bg-purple-500/10 text-purple-500"
              >
                <InfoItem label="Founder-Market Fit" value={report.human_capital.founder_market_fit} />
                <InfoItem label="Sentiment" value={report.human_capital.sentiment_churn} />
                <div className="mt-2">
                  <p className="text-xs text-muted-foreground mb-1">Leadership Gaps</p>
                  <ListItems items={report.human_capital.leadership_gaps} emptyMessage="No gaps identified" />
                </div>
              </PillarCard>

              <PillarCard
                title="Product Moat"
                icon={Lightbulb}
                color="bg-yellow-500/10 text-yellow-500"
              >
                <InfoItem label="IP Audit" value={report.product_moat.ip_audit} />
                <InfoItem label="Technical USP" value={report.product_moat.technical_usp} />
                <div className="mt-2">
                  <p className="text-xs text-muted-foreground mb-1">Key Claims</p>
                  <ListItems items={report.product_moat.claims} />
                </div>
              </PillarCard>

              <PillarCard
                title="Momentum"
                icon={Rocket}
                color="bg-orange-500/10 text-orange-500"
              >
                <InfoItem label="Partnership Velocity" value={report.momentum.partnership_velocity} />
                <InfoItem label="Media Sentiment" value={report.momentum.media_sentiment} />
                <div className="mt-2">
                  <p className="text-xs text-muted-foreground mb-1">Social Proof</p>
                  <ListItems items={report.momentum.social_proof} />
                </div>
              </PillarCard>

              <PillarCard
                title="Risk Assessment"
                icon={AlertTriangle}
                color="bg-red-500/10 text-red-500"
              >
                <InfoItem label="Concentration Risk" value={report.risk_assessment.concentration_risk} />
                <div className="mt-2">
                  <p className="text-xs text-muted-foreground mb-1">Negative Signals</p>
                  <ListItems items={report.risk_assessment.negative_signals} emptyMessage="No red flags" />
                </div>
              </PillarCard>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function CompetitorAnalysisPage() {
  const [companyName, setCompanyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<CompetitorDiscoveryResponse | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!companyName.trim()) {
      toast({
        title: "Company name required",
        description: "Please enter a company name to analyze competitors",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);

    try {
      const result = await discoverCompetitors(companyName.trim());
      setAnalysis(result);
      toast({
        title: "Analysis Complete",
        description: `Found ${result.competitors_identified.length} competitors for ${companyName}`,
      });
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to analyze competitors. Please try again.",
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
    <PageLayout title="Competitor Analysis" subtitle="Compare companies and identify market opportunities">
      <div className="space-y-8">
        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Find Competitors</h2>
              <p className="text-sm text-muted-foreground">Enter a company name to discover and analyze its competitors</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="e.g., Stripe, Notion, Figma..."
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
                  Discovering...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Discover
                </>
              )}
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Quick search:</span>
            {["Stripe", "Slack", "Notion", "Figma", "Canva"].map((name) => (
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
                  <BarChart3 className="h-8 w-8 text-primary" />
                </div>
              </div>
              <p className="mt-6 text-lg text-muted-foreground">Discovering competitors...</p>
              <p className="text-sm text-muted-foreground/70">Analyzing market landscape for {companyName}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence mode="wait">
          {analysis && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    <span className="gradient-competitor">{analysis.searched_for}</span> Competitive Landscape
                  </h2>
                  <p className="text-muted-foreground">
                    {analysis.competitors_identified.length} competitors identified and analyzed
                  </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-medium">Live Analysis</span>
                </div>
              </motion.div>

              {/* Competitors Overview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-panel rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-4">Identified Competitors</h3>
                <div className="flex flex-wrap gap-3">
                  {analysis.competitors_identified.map((name, index) => (
                    <motion.div
                      key={name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 + index * 0.05 }}
                      className="px-4 py-2 rounded-lg bg-secondary text-foreground font-medium flex items-center gap-2"
                    >
                      <Building2 className="h-4 w-4 text-primary" />
                      {name}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Detailed Analysis Cards */}
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Detailed Competitor Analysis</h3>
                <div className="space-y-6">
                  {analysis.detailed_analysis.map((report, index) => (
                    <CompetitorReportCard key={report.company_name} report={report} index={index} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!analysis && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-secondary mb-6">
              <Users className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No Analysis Yet</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Enter a company name above to discover competitors, compare market positions,
              and get comprehensive 6-pillar analysis for each competitor.
            </p>
          </motion.div>
        )}
      </div>
    </PageLayout>
  );
}
