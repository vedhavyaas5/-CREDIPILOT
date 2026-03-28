// Advanced Type Definitions for CrediPilot Enterprise

export interface ComplianceFramework {
  id: string;
  name: string;
  standard: string; // RBI, Basel III, IFRS, KYC/AML
  status: 'compliance' | 'non-compliance' | 'warning';
  score: number; // 0-100
  checks: ComplianceCheck[];
}

export interface ComplianceCheck {
  id: string;
  category: string;
  rule: string;
  status: 'pass' | 'fail' | 'pending' | 'exception';
  weight: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  evidence: string;
}

export interface MLModel {
  id: string;
  name: string;
  version: string;
  accuracy: number;
  lastTrained: string;
  confidenceScore: number;
}

export interface RiskScore {
  overallScore: number; // 0-100, higher = riskier
  creditRisk: number;
  fraudRisk: number;
  complianceRisk: number;
  operationalRisk: number;
  factors: RiskFactor[];
}

export interface RiskFactor {
  name: string;
  weight: number;
  contribution: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface ForensicAnalysis {
  documentHash: string;
  fingerprint: string;
  anomalies: Anomaly[];
  authenticityScore: number;
  tamperedSections: string[];
}

export interface Anomaly {
  type: string;
  location: string;
  severity: 'info' | 'warning' | 'critical';
  description: string;
}

export interface AuditTrail {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  blockchainHash?: string;
  immutable: boolean;
}

export interface AnalyticsData {
  timeRange: string;
  avgProcessingTime: number;
  successRate: number;
  complianceRate: number;
  flaggedApplications: number;
  trends: TrendData[];
}

export interface TrendData {
  timestamp: string;
  value: number;
  metric: string;
}

export interface ExportFormat {
  type: 'pdf' | 'json' | 'blockchain' | 'html';
  includeAnalytics: boolean;
  includeAuditTrail: boolean;
  signature: string;
}

export interface ApplicantResult {
  id: string;
  applicantName: string;
  applicantId: string;
  companyName?: string;
  sector?: string;
  riskScore: number;
  overallStatus: 'approved' | 'flagged' | 'rejected';
  complianceScore: number;
  fraudRisk: number;
  verificationStatus: 'verified' | 'discrepancy' | 'failed';
  recommendedAmount: number;
  interestRate: number;
  analysisTime: string;
  creditScore?: number;
  loanAmount?: number;
  loanTerm?: number;
  declineReason?: string | null;
  approvalNotes?: string | null;
  documentStatus?: string;
  uploadDate?: string;
}
