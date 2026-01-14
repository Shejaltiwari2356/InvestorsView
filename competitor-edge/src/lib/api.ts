/**
 * API Service Layer
 * Connects frontend to the Investor Intelligence Suite backend
 */

import type {
    FullCompanyReport,
    CompetitorDiscoveryResponse,
    MarketAnalysisResponse,
    DeckAuditResponse,
    FactCheckResponse,
    HealthCheckResponse,
} from '@/types/api';

// API Base URL - can be configured via environment variable
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/**
 * Generic fetch wrapper with error handling
 */
async function fetchAPI<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(error.detail || `API Error: ${response.status}`);
    }

    return response.json();
}

/**
 * Fetch with FormData for file uploads
 */
async function fetchFormData<T>(
    endpoint: string,
    formData: FormData
): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header - browser will set it with boundary
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(error.detail || `API Error: ${response.status}`);
    }

    return response.json();
}

// ============================================================================
// Health Check
// ============================================================================

export async function checkHealth(): Promise<HealthCheckResponse> {
    return fetchAPI<HealthCheckResponse>('/');
}

// ============================================================================
// Company Analysis API
// ============================================================================

export async function analyzeCompany(companyName: string): Promise<FullCompanyReport> {
    return fetchAPI<FullCompanyReport>('/company/analyze', {
        method: 'POST',
        body: JSON.stringify({ company_name: companyName }),
    });
}

// ============================================================================
// Competitor Discovery API
// ============================================================================

export async function discoverCompetitors(projectName: string): Promise<CompetitorDiscoveryResponse> {
    return fetchAPI<CompetitorDiscoveryResponse>('/competitor/discover', {
        method: 'POST',
        body: JSON.stringify({ project_name: projectName }),
    });
}

// ============================================================================
// Market Analysis API
// ============================================================================

export async function analyzeMarket(companyName: string): Promise<MarketAnalysisResponse> {
    return fetchAPI<MarketAnalysisResponse>(`/market/analyze?name=${encodeURIComponent(companyName)}`);
}

// ============================================================================
// Deck Audit API
// ============================================================================

export async function auditDeck(files: File[]): Promise<DeckAuditResponse> {
    const formData = new FormData();
    files.forEach((file) => {
        formData.append('files', file);
    });

    return fetchFormData<DeckAuditResponse>('/deck/audit', formData);
}

// ============================================================================
// Fact Check API
// ============================================================================

export async function verifyFacts(file: File): Promise<FactCheckResponse> {
    const formData = new FormData();
    formData.append('file', file);

    return fetchFormData<FactCheckResponse>('/fact-check/verify', formData);
}

// ============================================================================
// Export all API functions
// ============================================================================

export const api = {
    checkHealth,
    analyzeCompany,
    discoverCompetitors,
    analyzeMarket,
    auditDeck,
    verifyFacts,
};

export default api;
