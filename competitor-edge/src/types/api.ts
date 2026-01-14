/**
 * API Types matching the backend schemas
 * Based on the merged agent's Pydantic models
 */

// ============================================================================
// Company Analysis Types (6-Pillar Model)
// ============================================================================

export interface Pillar1Identity {
    sub_sector: string;
    value_proposition: string;
    reach: string;
}

export interface Pillar2Financials {
    funding_velocity: string;
    investor_pedigree: string;
    burn_estimate: string;
    traction_milestones: string[];
}

export interface Pillar3HumanCapital {
    founder_market_fit: string;
    leadership_gaps: string[];
    sentiment_churn: string;
}

export interface Pillar4Moat {
    ip_audit: string;
    technical_usp: string;
    claims: string[];
}

export interface Pillar5Momentum {
    partnership_velocity: string;
    media_sentiment: string;
    social_proof: string[];
}

export interface Pillar6Risk {
    negative_signals: string[];
    concentration_risk: string;
}

export interface FullCompanyReport {
    company_name: string;
    strategic_identity: Pillar1Identity;
    financial_footprint: Pillar2Financials;
    human_capital: Pillar3HumanCapital;
    product_moat: Pillar4Moat;
    momentum: Pillar5Momentum;
    risk_assessment: Pillar6Risk;
}

// ============================================================================
// Competitor Analysis Types
// ============================================================================

export interface CompetitorDiscoveryResponse {
    status: string;
    searched_for: string;
    competitors_identified: string[];
    detailed_analysis: FullCompanyReport[];
}

// ============================================================================
// Market Analysis Types (SWOT/PESTLE)
// ============================================================================

export interface FinancialMetrics {
    revenue_growth_yoy: string;
    gross_profit_margin: string;
    ebitda_margin: string;
    debt_to_equity: string;
    return_on_equity_roe: string;
}

export interface MarketNumericalData {
    industry_cagr: string;
    market_share_percentage: string;
    avg_customer_acquisition_cost: string | null;
}

export interface SWOTPoint {
    point: string;
    evidence: string;
}

export interface SWOT {
    strengths: SWOTPoint[];
    weaknesses: SWOTPoint[];
    opportunities: SWOTPoint[];
    threats: SWOTPoint[];
}

export interface PESTLE {
    political: string;
    economic: string;
    social: string;
    technological: string;
    legal: string;
    environmental: string;
}

export interface TargetPersona {
    segment_name: string;
    pain_points: string[];
    buying_triggers: string;
}

export interface CompetitorComparison {
    competitor_name: string;
    market_share_estimate: string;
    competitive_advantage: string;
}

export interface MarketAnalysisResponse {
    company_name: string;
    sector: string;
    estimated_market_cap: string;
    financial_kpis: FinancialMetrics;
    market_stats: MarketNumericalData;
    executive_summary: string;
    key_trends: string[];
    swot_analysis: SWOT;
    pestle_analysis: PESTLE;
    target_customers: TargetPersona[];
    competitor_landscape: CompetitorComparison[];
    recommendation: string;
}

// ============================================================================
// Deck Audit Types
// ============================================================================

export interface DeckAuditItem {
    startup_name: string;
    audit_results: string;
    market_intel: string;
}

export interface DeckAuditResponse {
    comparative_report: string;
    final_analyses: DeckAuditItem[];
}

// ============================================================================
// Fact Check Types
// ============================================================================

export interface ClaimVerification {
    claim: string;
    verdict: 'VERIFIED' | 'INACCURATE' | 'UNVERIFIABLE';
    evidence_summary: string;
    sources: string[];
}

export interface FactCheckResponse {
    filename: string;
    claims: ClaimVerification[];
}

// ============================================================================
// API Health Check
// ============================================================================

export interface HealthCheckResponse {
    status: string;
    service: string;
    agents: string[];
    docs: string;
}
