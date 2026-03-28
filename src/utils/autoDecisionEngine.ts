/**
 * Real-time Auto-Decision Engine for Enterprise Automation
 * Hackathon-grade automated underwriting decisions
 */

export interface DecisionConfig {
  autoApproveThreshold: number // Risk score < this = auto-approve
  autoRejectThreshold: number // Risk score > this = auto-reject
  requireManualReview: boolean
  complianceMinScore: number
  fraudRiskMaxThreshold: number
}

export interface DecisionResult {
  decision: 'approved' | 'flagged' | 'rejected'
  confidence: number
  reason: string
  recommendations: string[]
  requiresApproval: boolean
  processingTime: number
  automatedDecision: boolean
}

export const DEFAULT_DECISION_CONFIG: DecisionConfig = {
  autoApproveThreshold: 30, // Risk score < 30 = auto-approve
  autoRejectThreshold: 70, // Risk score > 70 = auto-reject
  requireManualReview: false,
  complianceMinScore: 50,
  fraudRiskMaxThreshold: 40,
}

/**
 * Real-time auto-decision engine
 * Makes instant decisions based on configurable thresholds
 */
export const makeAutoDecision = (
  riskScore: number,
  complianceScore: number,
  fraudRisk: number,
  config: DecisionConfig = DEFAULT_DECISION_CONFIG
): DecisionResult => {
  const startTime = Date.now()
  let decision: 'approved' | 'flagged' | 'rejected' = 'flagged'
  let confidence = 0
  let automatedDecision = false
  const reasons: string[] = []
  const recommendations: string[] = []
  let requiresApproval = false

  // Check fraud risk first (highest priority)
  if (fraudRisk > config.fraudRiskMaxThreshold) {
    decision = 'rejected'
    confidence = 95
    reasons.push(`Fraud risk too high (${fraudRisk.toFixed(1)}/100)`)
    recommendations.push('Escalate to fraud investigation team')
    recommendations.push('Request additional documentation')
    automatedDecision = true
  }
  // Check compliance
  else if (complianceScore < config.complianceMinScore) {
    decision = 'flagged'
    confidence = 85
    reasons.push(`Compliance score below minimum (${complianceScore.toFixed(1)}/100)`)
    recommendations.push('Request missing compliance documents')
    recommendations.push('Verify regulatory requirements')
    requiresApproval = true
  }
  // Auto-approve based on risk score
  else if (riskScore < config.autoApproveThreshold) {
    decision = 'approved'
    confidence = 90
    reasons.push(`Low risk score (${riskScore}/100)`)
    recommendations.push('Proceed with disbursement')
    recommendations.push('Standard documentation package sufficient')
    automatedDecision = true
  }
  // Auto-reject based on risk score
  else if (riskScore > config.autoRejectThreshold) {
    decision = 'rejected'
    confidence = 92
    reasons.push(`High risk score (${riskScore}/100)`)
    recommendations.push('Explain denial reason to applicant')
    recommendations.push('Offer alternative lower-amount loan')
    automatedDecision = true
  }
  // Manual review needed
  else {
    decision = 'flagged'
    confidence = 75
    reasons.push(`Risk score in manual review zone (${riskScore}/100)`)
    recommendations.push('Schedule officer review meeting')
    recommendations.push('Request additional financial statements')
    recommendations.push('Conduct site verification if applicable')
    requiresApproval = true
  }

  const processingTime = Date.now() - startTime

  return {
    decision,
    confidence,
    reason: reasons[0],
    recommendations,
    requiresApproval,
    processingTime,
    automatedDecision,
  }
}

/**
 * Generate AI-powered insight based on risk factors
 */
export const generateAIInsight = (
  riskScore: number,
  creditScore: number,
  debtRatio: number
): string => {
  let insight = ''

  if (riskScore < 30) {
    insight = `✅ Excellent applicant profile. Low-risk loan with strong repayment potential. ${
      creditScore > 700 ? 'High credit score indicates excellent financial management.' : ''
    }`
  } else if (riskScore < 50) {
    insight = `⚠️ Good applicant profile with manageable risk. ${
      debtRatio > 0.5 ? 'Consider requiring lower loan amount to improve debt ratio.' : 'Standard approval process recommended.'
    }`
  } else if (riskScore < 70) {
    insight = `⚡ Moderate risk applicant. Recommend additional collateral or guarantor. ${
      creditScore < 600 ? 'Credit history shows payment issues - enhanced due diligence needed.' : ''
    }`
  } else {
    insight = `🔴 High-risk applicant. Recommend rejection or significant restructuring (lower amount, higher rate, collateral). Strong monitoring required if approved.`
  }

  return insight
}

/**
 * Bulk process decisions for batch of applicants
 */
export const processBulkDecisions = (
  applicants: Array<{
    id: string
    riskScore: number
    complianceScore: number
    fraudRisk: number
    creditScore: number
    debtRatio: number
  }>,
  config: DecisionConfig = DEFAULT_DECISION_CONFIG
) => {
  const decisions = applicants.map(app => ({
    applicantId: app.id,
    decision: makeAutoDecision(app.riskScore, app.complianceScore, app.fraudRisk, config),
    insight: generateAIInsight(app.riskScore, app.creditScore, app.debtRatio),
  }))

  const stats = {
    totalProcessed: decisions.length,
    autoApproved: decisions.filter(d => d.decision.automatedDecision && d.decision.decision === 'approved').length,
    autoRejected: decisions.filter(d => d.decision.automatedDecision && d.decision.decision === 'rejected').length,
    manualReview: decisions.filter(d => d.decision.requiresApproval).length,
    avgProcessingTime: Math.round(decisions.reduce((sum, d) => sum + d.decision.processingTime, 0) / decisions.length),
    avgConfidence: Math.round(decisions.reduce((sum, d) => sum + d.decision.confidence, 0) / decisions.length),
  }

  return { decisions, stats }
}

/**
 * Generate compliance score based on multiple factors
 */
export const generateComplianceScore = (
  documentStatus: string,
  verificationStatus: string,
  dataQuality: number
): number => {
  let score = 50

  // Document status (40 points possible)
  if (documentStatus === 'verified') score += 40
  else if (documentStatus === 'discrepancy') score += 20
  else score += 0

  // Verification status (30 points possible)
  if (verificationStatus === 'verified') score += 30
  else if (verificationStatus === 'discrepancy') score += 15
  else score += 0

  // Data quality (30 points possible)
  score += Math.round((dataQuality / 100) * 30)

  return Math.min(100, score)
}

/**
 * Fraud risk calculation
 */
export const calculateFraudRisk = (
  creditScore: number,
  debtRatio: number,
  businessAge: number,
  loanToIncome: number
): number => {
  let fraudRisk = 20 // Base score

  // Unusual credit patterns
  if (creditScore < 400) fraudRisk += 30
  else if (creditScore < 500) fraudRisk += 20
  else if (creditScore < 600) fraudRisk += 10

  // Suspicious debt patterns
  if (debtRatio > 0.8) fraudRisk += 25
  else if (debtRatio > 0.6) fraudRisk += 15

  // Very new business (high fraud risk)
  if (businessAge < 0.5) fraudRisk += 30
  else if (businessAge < 1) fraudRisk += 20

  // Excessive loan amount
  if (loanToIncome > 2) fraudRisk += 25
  else if (loanToIncome > 1.5) fraudRisk += 15

  return Math.min(100, Math.max(5, fraudRisk))
}
