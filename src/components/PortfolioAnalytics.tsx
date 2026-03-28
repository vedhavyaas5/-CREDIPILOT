import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ApplicantResult } from '../types'
import '../styles/PortfolioAnalytics.css'

interface PortfolioAnalyticsProps {
  results: ApplicantResult[]
  isLoading?: boolean
}

const PortfolioAnalytics: React.FC<PortfolioAnalyticsProps> = ({ results, isLoading = false }) => {
  const [selectedSector, setSelectedSector] = useState<string | null>(null)

  // Calculate metrics
  const totalApps = results.length
  const approved = results.filter(r => r.overallStatus === 'approved').length
  const flagged = results.filter(r => r.overallStatus === 'flagged').length
  const rejected = results.filter(r => r.overallStatus === 'rejected').length
  const approvalRate = totalApps > 0 ? ((approved / totalApps) * 100).toFixed(1) : '0'
  const avgRiskScore = totalApps > 0 ? (results.reduce((sum, r) => sum + r.riskScore, 0) / totalApps).toFixed(1) : '0'
  const portfolioTotal = results.reduce((sum, r) => sum + r.recommendedAmount, 0)
  const avgLoanAmount = totalApps > 0 ? portfolioTotal / totalApps : 0

  // Sector analysis
  const sectors = selectedSector
    ? Array.from(new Set([selectedSector]))
    : Array.from(new Set(results.map(r => r.sector || 'Unknown')))

  const sectorBreakdown = sectors.map(sector => {
    const sectorResults = sector === 'Unknown' 
      ? results.filter(r => !r.sector || r.sector === 'Unknown')
      : results.filter(r => r.sector === sector)
    return {
      sector,
      count: sectorResults.length,
      approved: sectorResults.filter(r => r.overallStatus === 'approved').length,
      flagged: sectorResults.filter(r => r.overallStatus === 'flagged').length,
      rejected: sectorResults.filter(r => r.overallStatus === 'rejected').length,
      avgRisk: sectorResults.length > 0 
        ? (sectorResults.reduce((sum, r) => sum + r.riskScore, 0) / sectorResults.length).toFixed(1)
        : '0',
      totalAmount: sectorResults.reduce((sum, r) => sum + r.recommendedAmount, 0),
    }
  })

  // Risk distribution
  const riskRanges = [
    { range: '0-20', min: 0, max: 20, label: 'Very Low' },
    { range: '21-40', min: 21, max: 40, label: 'Low' },
    { range: '41-60', min: 41, max: 60, label: 'Medium' },
    { range: '61-80', min: 61, max: 80, label: 'High' },
    { range: '81-100', min: 81, max: 100, label: 'Very High' },
  ]

  const riskDistribution = riskRanges.map(range => ({
    ...range,
    count: results.filter(r => r.riskScore >= range.min && r.riskScore <= range.max).length,
    percentage: results.length > 0
      ? ((results.filter(r => r.riskScore >= range.min && r.riskScore <= range.max).length / results.length) * 100).toFixed(1)
      : '0',
  }))

  // Credit score insights
  const avgCreditScore = results.length > 0
    ? (results.reduce((sum, r) => sum + (r.creditScore || 0), 0) / results.filter(r => r.creditScore).length).toFixed(0)
    : '0'

  // Document status
  const docVerified = results.filter(r => r.documentStatus === 'verified').length
  const docPending = results.filter(r => r.documentStatus === 'pending').length
  const docFailed = results.filter(r => r.documentStatus === 'failed').length

  // Insights
  const getInsights = () => {
    const insights = []
    
    if (parseFloat(approvalRate) > 70) {
      insights.push({
        type: 'positive',
        icon: '✅',
        text: `Strong approval rate at ${approvalRate}% - Portfolio is performing well`,
      })
    } else if (parseFloat(approvalRate) < 40) {
      insights.push({
        type: 'warning',
        icon: '⚠️',
        text: `Low approval rate at ${approvalRate}% - Review underwriting criteria`,
      })
    }

    if (parseFloat(avgRiskScore) < 40) {
      insights.push({
        type: 'positive',
        icon: '🎯',
        text: 'Low-risk portfolio - Good diversification detected',
      })
    }

    if (rejected > approved * 0.5) {
      insights.push({
        type: 'warning',
        icon: '⚠️',
        text: `High rejection rate - ${((rejected / totalApps) * 100).toFixed(0)}% applications declined`,
      })
    }

    if (docVerified > (totalApps * 0.9)) {
      insights.push({
        type: 'positive',
        icon: '✅',
        text: 'Document verification excellent - 90%+ successfully verified',
      })
    }

    return insights
  }

  const insights = getInsights()

  return (
    <motion.div
      className="portfolio-analytics"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Key Metrics */}
      <section className="metrics-section">
        <h2 className="section-title">Portfolio Overview</h2>
        <div className="metrics-grid">
          <motion.div
            className="metric-card"
            whileHover={{ scale: 1.05 }}
          >
            <div className="metric-icon">📊</div>
            <div className="metric-content">
              <div className="metric-value">{totalApps}</div>
              <div className="metric-label">Total Applications</div>
            </div>
          </motion.div>

          <motion.div
            className="metric-card approved"
            whileHover={{ scale: 1.05 }}
          >
            <div className="metric-icon">✅</div>
            <div className="metric-content">
              <div className="metric-value">{approved}</div>
              <div className="metric-label">Approved ({approvalRate}%)</div>
            </div>
          </motion.div>

          <motion.div
            className="metric-card flagged"
            whileHover={{ scale: 1.05 }}
          >
            <div className="metric-icon">⚠️</div>
            <div className="metric-content">
              <div className="metric-value">{flagged}</div>
              <div className="metric-label">Flagged for Review</div>
            </div>
          </motion.div>

          <motion.div
            className="metric-card rejected"
            whileHover={{ scale: 1.05 }}
          >
            <div className="metric-icon">❌</div>
            <div className="metric-content">
              <div className="metric-value">{rejected}</div>
              <div className="metric-label">Rejected</div>
            </div>
          </motion.div>

          <motion.div
            className="metric-card"
            whileHover={{ scale: 1.05 }}
          >
            <div className="metric-icon">🎯</div>
            <div className="metric-content">
              <div className="metric-value">{avgRiskScore}</div>
              <div className="metric-label">Avg Risk Score</div>
            </div>
          </motion.div>

          <motion.div
            className="metric-card"
            whileHover={{ scale: 1.05 }}
          >
            <div className="metric-icon">💰</div>
            <div className="metric-content">
              <div className="metric-value">₹{(portfolioTotal / 10000000).toFixed(1)}Cr</div>
              <div className="metric-label">Portfolio Total</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Risk Distribution Heatmap */}
      <section className="heatmap-section">
        <h2 className="section-title">Risk Distribution</h2>
        <div className="risk-heatmap">
          {riskDistribution.map((range, idx) => (
            <motion.div
              key={idx}
              className="risk-bar-group"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="risk-label-group">
                <span className="risk-range">{range.range}</span>
                <span className="risk-name">{range.label}</span>
              </div>
              <div className="risk-bar-container">
                <motion.div
                  className={`risk-bar risk-${range.label.toLowerCase().replace(' ', '-')}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(range.count / Math.max(...riskDistribution.map(r => r.count)) || 1) * 100}%` }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                />
              </div>
              <div className="risk-stats">
                <span className="risk-count">{range.count} apps</span>
                <span className="risk-percentage">{range.percentage}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sector Analysis */}
      <section className="sector-section">
        <div className="sector-header">
          <h2 className="section-title">Sector-wise Breakdown</h2>
          {selectedSector && (
            <motion.button
              className="btn-clear-filter"
              onClick={() => setSelectedSector(null)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              ✕ Clear Filter
            </motion.button>
          )}
        </div>

        <div className="sector-grid">
          {sectorBreakdown.map((sector, idx) => (
            <motion.div
              key={idx}
              className={`sector-card ${selectedSector === sector.sector ? 'active' : ''}`}
              onClick={() => setSelectedSector(selectedSector === sector.sector ? null : sector.sector)}
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <div className="sector-name">{sector.sector}</div>
              <div className="sector-stat approved">
                <span className="stat-label">Approved</span>
                <span className="stat-value">{sector.approved}</span>
              </div>
              <div className="sector-stat flagged">
                <span className="stat-label">Flagged</span>
                <span className="stat-value">{sector.flagged}</span>
              </div>
              <div className="sector-stat rejected">
                <span className="stat-label">Rejected</span>
                <span className="stat-value">{sector.rejected}</span>
              </div>
              <div className="sector-footer">
                <div className="sector-risk">Risk: {sector.avgRisk}</div>
                <div className="sector-amount">₹{(sector.totalAmount / 10000000).toFixed(1)}Cr</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Document & Credit Metrics */}
      <section className="metrics-section">
        <h2 className="section-title">Data Quality & Credit Profile</h2>
        <div className="quality-grid">
          <motion.div className="quality-card">
            <h3>Document Verification</h3>
            <div className="quality-bars">
              <div className="quality-item">
                <span className="quality-label">Verified</span>
                <div className="quality-bar-container">
                  <motion.div
                    className="quality-bar verified"
                    initial={{ width: 0 }}
                    animate={{ width: `${(docVerified / totalApps) * 100}%` }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  />
                </div>
                <span className="quality-count">{docVerified}</span>
              </div>
              <div className="quality-item">
                <span className="quality-label">Pending</span>
                <div className="quality-bar-container">
                  <motion.div
                    className="quality-bar pending"
                    initial={{ width: 0 }}
                    animate={{ width: `${(docPending / totalApps) * 100}%` }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  />
                </div>
                <span className="quality-count">{docPending}</span>
              </div>
              <div className="quality-item">
                <span className="quality-label">Failed</span>
                <div className="quality-bar-container">
                  <motion.div
                    className="quality-bar failed"
                    initial={{ width: 0 }}
                    animate={{ width: `${(docFailed / totalApps) * 100}%` }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  />
                </div>
                <span className="quality-count">{docFailed}</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="quality-card">
            <h3>Credit Score Profile</h3>
            <div className="credit-stats">
              <div className="credit-stat">
                <span className="credit-label">Average Score</span>
                <span className="credit-value">{avgCreditScore}</span>
              </div>
              <div className="credit-stat">
                <span className="credit-label">Avg Loan Amount</span>
                <span className="credit-value">₹{(avgLoanAmount / 1000000).toFixed(1)}L</span>
              </div>
              <div className="credit-stat">
                <span className="credit-label">Avg Interest Rate</span>
                <span className="credit-value">
                  {results.length > 0
                    ? ((results.reduce((sum, r) => sum + r.interestRate, 0) / results.length) * 100).toFixed(1)
                    : '0'}
                  %
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI Insights */}
      {insights.length > 0 && (
        <section className="insights-section">
          <h2 className="section-title">🤖 AI-Powered Insights</h2>
          <div className="insights-grid">
            {insights.map((insight, idx) => (
              <motion.div
                key={idx}
                className={`insight-card ${insight.type}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <span className="insight-icon">{insight.icon}</span>
                <span className="insight-text">{insight.text}</span>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  )
}

export default PortfolioAnalytics
