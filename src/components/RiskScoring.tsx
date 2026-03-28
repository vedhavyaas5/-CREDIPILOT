import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import '../styles/RiskScoring.css'
import type { RiskScore } from '../types'

interface RiskScoringProps {
  isProcessing: boolean
}

const RiskScoring: React.FC<RiskScoringProps> = ({ isProcessing }) => {
  const [riskScore, setRiskScore] = useState<RiskScore>({
    overallScore: 0,
    creditRisk: 0,
    fraudRisk: 0,
    complianceRisk: 0,
    operationalRisk: 0,
    factors: [],
  })

  useEffect(() => {
    if (!isProcessing) return

    // Simulate risk score calculation
    const scores = {
      creditRisk: 35,
      fraudRisk: 78,
      complianceRisk: 92,
      operationalRisk: 45,
    }

    const overall = (scores.creditRisk + scores.fraudRisk + scores.complianceRisk + scores.operationalRisk) / 4

    setRiskScore({
      overallScore: overall,
      creditRisk: scores.creditRisk,
      fraudRisk: scores.fraudRisk,
      complianceRisk: scores.complianceRisk,
      operationalRisk: scores.operationalRisk,
      factors: [
        { name: 'Revenue Discrepancy', weight: 0.35, contribution: 28, severity: 'critical' },
        { name: 'GST Filing Inconsistency', weight: 0.28, contribution: 24, severity: 'high' },
        { name: 'Debt-to-Income Ratio', weight: 0.15, contribution: 12, severity: 'medium' },
        { name: 'Credit History Gap', weight: 0.12, contribution: 8, severity: 'medium' },
        { name: 'Entity Verification', weight: 0.10, contribution: 5, severity: 'low' },
      ],
    })
  }, [isProcessing])

  const getRiskColor = (score: number) => {
    if (score < 30) return '#10b981' // emerald green
    if (score < 60) return '#f59e0b' // amber
    return '#ef4444' // red
  }

  const getRiskLabel = (score: number) => {
    if (score < 30) return 'LOW RISK'
    if (score < 60) return 'MEDIUM RISK'
    if (score < 80) return 'HIGH RISK'
    return 'CRITICAL RISK'
  }

  return (
    <motion.div
      className="risk-scoring-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="risk-header">
        <h3>🎯 ML-POWERED RISK SCORING ENGINE</h3>
        <span className="model-info">Model v3.2 | Accuracy: 96.8%</span>
      </div>

      {/* Overall Risk Score */}
      <div className="overall-risk">
        <motion.div
          className="risk-circle"
          animate={{ rotate: isProcessing ? 360 : 0 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{
            borderColor: getRiskColor(riskScore.overallScore),
          }}
        >
          <div className="risk-value" style={{ color: getRiskColor(riskScore.overallScore) }}>
            {Math.round(riskScore.overallScore)}
          </div>
          <div className="risk-label">{getRiskLabel(riskScore.overallScore)}</div>
        </motion.div>

        <div className="risk-metrics">
          <div className="metric-item">
            <span className="metric-label">Credit Risk</span>
            <div className="metric-bar">
              <motion.div
                className="metric-fill"
                initial={{ width: 0 }}
                animate={{ width: `${riskScore.creditRisk}%` }}
                transition={{ delay: 0.8, duration: 0.8 }}
                style={{ backgroundColor: getRiskColor(riskScore.creditRisk) }}
              />
            </div>
            <span className="metric-value">{Math.round(riskScore.creditRisk)}%</span>
          </div>

          <div className="metric-item">
            <span className="metric-label">Fraud Risk</span>
            <div className="metric-bar">
              <motion.div
                className="metric-fill"
                initial={{ width: 0 }}
                animate={{ width: `${riskScore.fraudRisk}%` }}
                transition={{ delay: 1, duration: 0.8 }}
                style={{ backgroundColor: getRiskColor(riskScore.fraudRisk) }}
              />
            </div>
            <span className="metric-value">{Math.round(riskScore.fraudRisk)}%</span>
          </div>

          <div className="metric-item">
            <span className="metric-label">Compliance Risk</span>
            <div className="metric-bar">
              <motion.div
                className="metric-fill"
                initial={{ width: 0 }}
                animate={{ width: `${riskScore.complianceRisk}%` }}
                transition={{ delay: 1.2, duration: 0.8 }}
                style={{ backgroundColor: getRiskColor(riskScore.complianceRisk) }}
              />
            </div>
            <span className="metric-value">{Math.round(riskScore.complianceRisk)}%</span>
          </div>

          <div className="metric-item">
            <span className="metric-label">Operational Risk</span>
            <div className="metric-bar">
              <motion.div
                className="metric-fill"
                initial={{ width: 0 }}
                animate={{ width: `${riskScore.operationalRisk}%` }}
                transition={{ delay: 1.4, duration: 0.8 }}
                style={{ backgroundColor: getRiskColor(riskScore.operationalRisk) }}
              />
            </div>
            <span className="metric-value">{Math.round(riskScore.operationalRisk)}%</span>
          </div>
        </div>
      </div>

      {/* Risk Factors */}
      <div className="risk-factors">
        <h4>Risk Factor Decomposition</h4>
        <div className="factors-list">
          {riskScore.factors.map((factor, index) => (
            <motion.div
              key={index}
              className={`factor-item severity-${factor.severity}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5 + index * 0.1 }}
            >
              <div className="factor-header">
                <span className="factor-name">{factor.name}</span>
                <span className={`severity-badge ${factor.severity}`}>{factor.severity.toUpperCase()}</span>
              </div>
              <div className="factor-bar">
                <motion.div
                  className="factor-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${factor.contribution}%` }}
                  transition={{ delay: 1.5 + index * 0.1, duration: 0.6 }}
                />
              </div>
              <div className="factor-stats">
                <span>Weight: {(factor.weight * 100).toFixed(0)}%</span>
                <span>Contribution: {factor.contribution}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Risk Recommendation */}
      {riskScore.overallScore > 70 && (
        <motion.div
          className="risk-recommendation critical"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2 }}
        >
          <div className="recommendation-icon">⚠️</div>
          <div className="recommendation-text">
            <strong>CRITICAL RECOMMENDATION:</strong> Application flagged for mandatory human review. Multiple compliance guardrails triggered. Recommend detailed manual audit before proceeding.
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default RiskScoring
