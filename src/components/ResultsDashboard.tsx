import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { downloadPDFReport, downloadExcelCSV, generateDecisionLetter } from '../utils/reportGenerator'
import { makeAutoDecision, processBulkDecisions, generateAIInsight } from '../utils/autoDecisionEngine'
import { sendBulkNotifications, EmailNotification } from '../utils/emailNotifications'
import { auditTrail, logDecisionMade, generateComplianceReportHTML } from '../utils/auditTrail'
import '../styles/ResultsDashboard.css'

interface ApplicantResult {
  id: string
  applicantName: string
  applicantId: string
  riskScore: number
  overallStatus: 'approved' | 'flagged' | 'rejected'
  complianceScore: number
  fraudRisk: number
  verificationStatus: 'verified' | 'discrepancy' | 'failed'
  recommendedAmount: number
  interestRate: number
  analysisTime: string
  creditScore?: number
  loanAmount?: number
  loanTerm?: number
  sector?: string
  annualIncome?: number
  existingDebts?: number
  email?: string
  declineReason?: string
}

interface ResultsDashboardProps {
  results: ApplicantResult[]
  isLoading: boolean
  onExport: (format: 'pdf' | 'excel' | 'csv') => void
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  results,
  isLoading,
  onExport,
}) => {
  const [selectedApplicant, setSelectedApplicant] = useState<ApplicantResult | null>(null)
  const [sortBy, setSortBy] = useState<'riskScore' | 'status' | 'name'>('riskScore')
  const [showAutoDecisions, setShowAutoDecisions] = useState(false)
  const [autoDecisions, setAutoDecisions] = useState<any[]>([])
  const [notificationsSent, setNotificationsSent] = useState(false)
  const [complianceReport, setComplianceReport] = useState<string | null>(null)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [notificationLogs, setNotificationLogs] = useState<any[]>([])

  // Process auto-decisions
  const handleAutoDecisions = () => {
    const decisions = processBulkDecisions(
      results.map(r => ({
        id: r.applicantId,
        riskScore: r.riskScore,
        complianceScore: r.complianceScore,
        fraudRisk: r.fraudRisk,
        creditScore: r.creditScore || 600,
        debtRatio: 0.4,
      }))
    )

    decisions.decisions.forEach(item => {
      logDecisionMade(
        item.applicantId,
        item.decision.decision,
        results.find(r => r.applicantId === item.applicantId)?.riskScore || 0,
        results.find(r => r.applicantId === item.applicantId)?.recommendedAmount || 0
      )
    })

    setAutoDecisions(decisions.decisions)
    setShowAutoDecisions(true)
  }

  // Send email notifications
  const handleSendNotifications = async () => {
    const notifications: EmailNotification[] = results
      .filter(r => r.email)
      .map(r => ({
        recipientEmail: r.email!,
        recipientName: r.applicantName,
        applicantId: r.applicantId,
        decision: r.overallStatus as 'approved' | 'flagged' | 'rejected',
        interestRate: r.interestRate,
        loanAmount: r.loanAmount,
        recommendedAmount: r.recommendedAmount,
        reasons: r.declineReason ? [r.declineReason] : [],
      }))

    try {
      const logs = await sendBulkNotifications(notifications)
      setNotificationLogs(logs)
      setNotificationsSent(true)
      console.log('✅ Notifications sent:', logs)
    } catch (error) {
      console.error('❌ Error sending notifications:', error)
    }
  }

  // Generate compliance report
  const handleComplianceReport = () => {
    const report = generateComplianceReportHTML()
    setComplianceReport(report)
    const element = document.createElement('a')
    const file = new Blob([report], { type: 'text/html' })
    element.href = URL.createObjectURL(file)
    element.download = `credipilot-compliance-report-${Date.now()}.html`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    URL.revokeObjectURL(element.href)
  }

  const handleDownloadDecisionLetter = (result: ApplicantResult) => {
    const letter = generateDecisionLetter({
      applicantName: result.applicantName,
      applicantId: result.applicantId,
      companyName: result.sector || 'N/A',
      creditScore: result.creditScore || 0,
      loanAmount: result.loanAmount || result.recommendedAmount,
      loanTerm: result.loanTerm || 24,
      riskScore: result.riskScore,
      overallStatus: result.overallStatus,
      interestRate: result.interestRate,
      recommendedAmount: result.recommendedAmount,
      complianceScore: result.complianceScore,
      fraudRisk: result.fraudRisk,
      sector: result.sector || 'Other',
      annualIncome: result.annualIncome || 0,
      existingDebts: result.existingDebts || 0,
    })

    const element = document.createElement('a')
    const file = new Blob([letter], { type: 'text/plain;charset=utf-8;' })
    element.href = URL.createObjectURL(file)
    element.download = `${result.applicantId}-decision-letter.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    URL.revokeObjectURL(element.href)
  }

  // Export PDF with professional report
  const handleExportPDF = () => {
    const reportData = results.map(r => ({
      applicantName: r.applicantName,
      applicantId: r.applicantId,
      companyName: r.declineReason || 'N/A',
      creditScore: r.creditScore || 0,
      loanAmount: r.loanAmount || 0,
      loanTerm: r.loanTerm || 24,
      riskScore: r.riskScore,
      overallStatus: r.overallStatus,
      interestRate: r.interestRate,
      recommendedAmount: r.recommendedAmount,
      complianceScore: r.complianceScore,
      fraudRisk: r.fraudRisk,
      sector: r.sector || 'Other',
      annualIncome: r.annualIncome || 0,
      existingDebts: r.existingDebts || 0,
    }))
    downloadPDFReport(reportData, `credipilot-batch-report-${Date.now()}.html`)
  }

  // Export Excel
  const handleExportExcel = () => {
    const reportData = results.map(r => ({
      applicantName: r.applicantName,
      applicantId: r.applicantId,
      companyName: r.sector || 'N/A',
      creditScore: r.creditScore || 0,
      loanAmount: r.loanAmount || 0,
      loanTerm: r.loanTerm || 24,
      riskScore: r.riskScore,
      overallStatus: r.overallStatus,
      interestRate: r.interestRate,
      recommendedAmount: r.recommendedAmount,
      complianceScore: r.complianceScore,
      fraudRisk: r.fraudRisk,
      sector: r.sector || 'Other',
      annualIncome: r.annualIncome || 0,
      existingDebts: r.existingDebts || 0,
    }))
    downloadExcelCSV(reportData, `credipilot-results-${Date.now()}.csv`)
  }

  const sortedResults = [...results].sort((a, b) => {
    if (sortBy === 'riskScore') return a.riskScore - b.riskScore
    if (sortBy === 'name') return a.applicantName.localeCompare(b.applicantName)
    return 0
  })

  const approvedCount = results.filter(r => r.overallStatus === 'approved').length
  const flaggedCount = results.filter(r => r.overallStatus === 'flagged').length
  const rejectedCount = results.filter(r => r.overallStatus === 'rejected').length
  const avgRiskScore = (results.reduce((sum, r) => sum + r.riskScore, 0) / results.length).toFixed(1)
  const totalLoanAmount = results.reduce((sum, r) => sum + r.recommendedAmount, 0)
  const autoApprovedCount = autoDecisions.filter(a => a.decision?.decision === 'approved').length
  const autoRejectedCount = autoDecisions.filter(a => a.decision?.decision === 'rejected').length
  const manualReviewCount = autoDecisions.filter(a => a.decision?.requiresApproval).length
  const avgAutoConfidence = autoDecisions.length
    ? Math.round(autoDecisions.reduce((sum, a) => sum + (a.decision?.confidence || 0), 0) / autoDecisions.length)
    : 0
  const portfolioInsight = results.length
    ? generateAIInsight(
        Number(avgRiskScore),
        Math.round(results.reduce((sum, r) => sum + (r.creditScore || 620), 0) / results.length),
        0.42
      )
    : ''
  const selectedAutoRecommendation = selectedApplicant
    ? makeAutoDecision(selectedApplicant.riskScore, selectedApplicant.complianceScore, selectedApplicant.fraudRisk)
    : null

  const getStatusColor = (status: string) => {
    if (status === 'approved') return '#10b981'
    if (status === 'flagged') return '#f59e0b'
    return '#ef4444'
  }

  const getStatusIcon = (status: string) => {
    if (status === 'approved') return '✅'
    if (status === 'flagged') return '⚠️'
    return '❌'
  }

  return (
    <motion.div
      className="results-dashboard"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {/* Summary Stats */}
      <div className="results-summary">
        <h3 className="summary-title">📊 BATCH ANALYSIS RESULTS</h3>

        <div className="summary-stats-grid">
          <motion.div
            className="stat-card"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <span className="stat-icon">📋</span>
            <div className="stat-content">
              <div className="stat-label">Total Applications</div>
              <div className="stat-value">{results.length}</div>
            </div>
          </motion.div>

          <motion.div
            className="stat-card approved"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.45 }}
          >
            <span className="stat-icon">✅</span>
            <div className="stat-content">
              <div className="stat-label">Approved</div>
              <div className="stat-value">{approvedCount}</div>
            </div>
          </motion.div>

          <motion.div
            className="stat-card flagged"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="stat-icon">⚠️</span>
            <div className="stat-content">
              <div className="stat-label">Flagged</div>
              <div className="stat-value">{flaggedCount}</div>
            </div>
          </motion.div>

          <motion.div
            className="stat-card rejected"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.55 }}
          >
            <span className="stat-icon">❌</span>
            <div className="stat-content">
              <div className="stat-label">Rejected</div>
              <div className="stat-value">{rejectedCount}</div>
            </div>
          </motion.div>

          <motion.div
            className="stat-card"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span className="stat-icon">📈</span>
            <div className="stat-content">
              <div className="stat-label">Avg Risk Score</div>
              <div className="stat-value">{avgRiskScore}</div>
            </div>
          </motion.div>

          <motion.div
            className="stat-card"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.65 }}
          >
            <span className="stat-icon">💰</span>
            <div className="stat-content">
              <div className="stat-label">Total Loan Portfolio</div>
              <div className="stat-value">₹{(totalLoanAmount / 100000).toFixed(1)}L</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Export Controls */}
      <div className="action-controls-grid">
        <div className="control-section">
          <h4 className="control-header">📄 EXPORT & REPORTS</h4>
          <div className="export-controls">
            <motion.button
              className="btn-export pdf"
              onClick={handleExportPDF}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Generate professional PDF report"
            >
              <span>📊</span> Pro PDF Report
            </motion.button>
            <motion.button
              className="btn-export excel"
              onClick={handleExportExcel}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Export detailed Excel spreadsheet"
            >
              <span>📋</span> Excel Sheet
            </motion.button>
            <motion.button
              className="btn-export csv"
              onClick={() => onExport('csv')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Export as CSV data"
            >
              <span>📑</span> CSV Data
            </motion.button>
            <motion.button
              className="btn-export print"
              onClick={() => window.print()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Print report"
            >
              <span>🖨️</span> Print
            </motion.button>
          </div>
        </div>

        <div className="control-section">
          <h4 className="control-header">⚡ AUTOMATION & ACTIONS</h4>
          <div className="action-buttons">
            <motion.button
              className="btn-action auto-decision"
              onClick={handleAutoDecisions}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Generate instant auto-decisions"
            >
              <span>🤖</span> Auto-Decisions
            </motion.button>
            <motion.button
              className="btn-action notifications"
              onClick={handleSendNotifications}
              disabled={notificationsSent}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Send decision notifications to applicants"
            >
              <span>📧</span> {notificationsSent ? 'Sent' : 'Notify'}
            </motion.button>
            <motion.button
              className="btn-action compliance"
              onClick={handleComplianceReport}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Generate compliance & audit report"
            >
              <span>✅</span> Compliance
            </motion.button>
          </div>
        </div>
      </div>

      {(showAutoDecisions || notificationsSent || complianceReport) && (
        <div className="intelligence-strip">
          {showAutoDecisions && (
            <div className="intel-card">
              <div className="intel-title">Automation KPIs</div>
              <div className="intel-metrics">
                <span>Auto Approved: {autoApprovedCount}</span>
                <span>Auto Rejected: {autoRejectedCount}</span>
                <span>Manual Review: {manualReviewCount}</span>
                <span>Avg Confidence: {avgAutoConfidence}%</span>
              </div>
            </div>
          )}
          {notificationsSent && (
            <div className="intel-card success">
              <div className="intel-title">Notification Dispatch</div>
              <div className="intel-metrics">
                <span>Sent: {notificationLogs.filter(log => log.status === 'sent').length}</span>
                <span>Failed: {notificationLogs.filter(log => log.status === 'failed').length}</span>
                <span>Total: {notificationLogs.length}</span>
              </div>
            </div>
          )}
          {complianceReport && (
            <div className="intel-card info">
              <div className="intel-title">Compliance Evidence</div>
              <div className="intel-metrics">
                <span>Audit trail export generated successfully</span>
                <span>Regulatory documentation ready</span>
              </div>
            </div>
          )}
        </div>
      )}

      {portfolioInsight && (
        <div className="portfolio-insight-banner">
          <span className="insight-label">AI Portfolio Insight</span>
          <span className="insight-text">{portfolioInsight}</span>
        </div>
      )}

      {/* Sort Controls */}
      <div className="sort-controls">
        <label>Sort By:</label>
        <select value={sortBy} onChange={e => setSortBy(e.target.value as any)}>
          <option value="riskScore">Risk Score (Low to High)</option>
          <option value="name">Applicant Name</option>
          <option value="status">Status</option>
        </select>
      </div>

      {/* Results Table */}
      <motion.div
        className="results-table-wrapper"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <table className="results-table">
          <thead>
            <tr>
              <th>Applicant ID</th>
              <th>Name</th>
              <th>Risk Score</th>
              <th>Status</th>
              <th>Compliance</th>
              <th>Fraud Risk</th>
              <th>Verification</th>
              <th>Recommended Amount</th>
              <th>Interest Rate</th>
              <th>Analysis Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedResults.map((result, index) => (
              <motion.tr
                key={result.id}
                className={`result-row status-${result.overallStatus}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.05 }}
              >
                <td className="applicant-id">{result.applicantId}</td>
                <td className="applicant-name">{result.applicantName}</td>
                <td className="risk-score">
                  <span className="score-badge">{result.riskScore}</span>
                </td>
                <td className="status">
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(result.overallStatus) }}
                  >
                    {getStatusIcon(result.overallStatus)} {result.overallStatus.toUpperCase()}
                  </span>
                </td>
                <td className="compliance-score">{result.complianceScore}%</td>
                <td className="fraud-risk">
                  <span className={`risk-level-${result.fraudRisk > 70 ? 'high' : 'low'}`}>
                    {result.fraudRisk}%
                  </span>
                </td>
                <td className="verification">
                  {result.verificationStatus === 'verified' && <span className="verified">✅</span>}
                  {result.verificationStatus === 'discrepancy' && (
                    <span className="discrepancy">⚠️</span>
                  )}
                  {result.verificationStatus === 'failed' && <span className="failed">❌</span>}
                </td>
                <td className="amount">₹{(result.recommendedAmount / 100000).toFixed(2)}L</td>
                <td className="interest-rate">{result.interestRate}%</td>
                <td className="analysis-time">{result.analysisTime}</td>
                <td className="actions">
                  <motion.button
                    className="btn-view-detail"
                    onClick={() => setSelectedApplicant(result)}
                    whileHover={{ scale: 1.1 }}
                  >
                    👁️
                  </motion.button>
                  <motion.button
                    className="btn-download-detail"
                    onClick={() => handleDownloadDecisionLetter(result)}
                    whileHover={{ scale: 1.1 }}
                  >
                    📥
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Detail Modal */}
      {selectedApplicant && (
        <motion.div
          className="detail-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedApplicant(null)}
        >
          <motion.div
            className="detail-modal"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={e => e.stopPropagation()}
          >
            <button
              className="btn-close"
              onClick={() => setSelectedApplicant(null)}
            >
              ✕
            </button>

            <h3 className="modal-title">Detailed Analysis: {selectedApplicant.applicantName}</h3>

            <div className="modal-content">
              <div className="modal-section">
                <h4>Application Details</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">Applicant ID:</span>
                    <span className="value">{selectedApplicant.applicantId}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Analysis Time:</span>
                    <span className="value">{selectedApplicant.analysisTime}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Overall Status:</span>
                    <span
                      className="value"
                      style={{ color: getStatusColor(selectedApplicant.overallStatus) }}
                    >
                      {selectedApplicant.overallStatus.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <h4>Risk Assessment</h4>
                <div className="risk-breakdown">
                  <div className="risk-item">
                    <span>Overall Risk Score</span>
                    <div className="risk-bar">
                      <motion.div
                        className="risk-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedApplicant.riskScore}%` }}
                        transition={{ duration: 1 }}
                        style={{
                          backgroundColor:
                            selectedApplicant.riskScore > 70 ? '#ef4444' : '#f59e0b',
                        }}
                      />
                    </div>
                    <span className="risk-value">{selectedApplicant.riskScore}%</span>
                  </div>
                  <div className="risk-item">
                    <span>Fraud Risk</span>
                    <div className="risk-bar">
                      <motion.div
                        className="risk-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedApplicant.fraudRisk}%` }}
                        transition={{ duration: 1 }}
                        style={{
                          backgroundColor:
                            selectedApplicant.fraudRisk > 70 ? '#ef4444' : '#f59e0b',
                        }}
                      />
                    </div>
                    <span className="risk-value">{selectedApplicant.fraudRisk}%</span>
                  </div>
                  <div className="risk-item">
                    <span>Compliance Score</span>
                    <div className="risk-bar">
                      <motion.div
                        className="risk-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedApplicant.complianceScore}%` }}
                        transition={{ duration: 1 }}
                        style={{ backgroundColor: '#10b981' }}
                      />
                    </div>
                    <span className="risk-value">{selectedApplicant.complianceScore}%</span>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <h4>Loan Proposal</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">Recommended Amount:</span>
                    <span className="value">₹{(selectedApplicant.recommendedAmount / 100000).toFixed(2)}L</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Interest Rate:</span>
                    <span className="value">{selectedApplicant.interestRate}%</span>
                  </div>
                  {selectedAutoRecommendation && (
                    <div className="detail-item">
                      <span className="label">AI Instant Decision:</span>
                      <span className="value" style={{ color: getStatusColor(selectedAutoRecommendation.decision) }}>
                        {selectedAutoRecommendation.decision.toUpperCase()} ({selectedAutoRecommendation.confidence}%)
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="modal-actions">
                <motion.button
                  className="btn-approve"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ✅ APPROVE
                </motion.button>
                <motion.button
                  className="btn-flag"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ⚠️ FLAG FOR REVIEW
                </motion.button>
                <motion.button
                  className="btn-reject"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ❌ REJECT
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default ResultsDashboard
