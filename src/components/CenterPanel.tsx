import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './CenterPanel.css'

interface CenterPanelProps {
  isProcessing: boolean
  guardRailsTriggered: boolean
  onGenerateAuditTrail: () => void
  auditTrailGenerated: boolean
}

interface VerificationRule {
  id: string
  ruleId: string
  name: string
  status: 'pending' | 'passed' | 'failed'
  description: string
  timestamp?: string
}

const CenterPanel: React.FC<CenterPanelProps> = ({
  isProcessing,
  guardRailsTriggered,
  onGenerateAuditTrail,
  auditTrailGenerated,
}) => {
  const [rules, setRules] = useState<VerificationRule[]>([
    {
      id: '1',
      ruleId: '101',
      name: 'Entity Matching',
      status: 'pending',
      description: 'Name vs MCA Database',
    },
    {
      id: '2',
      ruleId: '204',
      name: 'Debt-to-Income Ratio',
      status: 'pending',
      description: 'Within RBI limits',
    },
    {
      id: '3',
      ruleId: '312',
      name: 'Revenue Reconciliation',
      status: 'pending',
      description: 'Self-declared vs GST Filed',
    },
    {
      id: '4',
      ruleId: '401',
      name: 'Collateral Valuation',
      status: 'pending',
      description: 'Asset verification',
    },
  ])

  // Simulate verification process
  useEffect(() => {
    if (!isProcessing) {
      setRules(r => r.map(rule => ({ ...rule, status: 'pending' })))
      return
    }

    const delays = [800, 1600, 2400, 3200]
    const statuses: ('passed' | 'failed')[] = ['passed', 'passed', 'failed', 'passed']

    delays.forEach((delay, index) => {
      setTimeout(() => {
        setRules(prevRules => {
          const updated = [...prevRules]
          updated[index].status = statuses[index]
          updated[index].timestamp = new Date().toLocaleTimeString()
          return updated
        })
      }, delay)
    })
  }, [isProcessing])

  const failedCount = rules.filter(r => r.status === 'failed').length
  const passedCount = rules.filter(r => r.status === 'passed').length

  return (
    <div className="center-panel">
      <motion.div
        className="verification-intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="panel-title">GUARDRAIL EXECUTION ENGINE</h2>
        <p className="panel-subtitle">Live Verification Pipeline</p>
      </motion.div>

      {/* Verification Checklist */}
      <motion.div
        className="verification-checklist"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {rules.map((rule, index) => (
          <motion.div
            key={rule.id}
            className={`verification-item verification-${rule.status}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.05 }}
          >
            <div className="verification-status">
              {rule.status === 'pending' && (
                <motion.div
                  className="status-pending"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  ⟳
                </motion.div>
              )}
              {rule.status === 'passed' && (
                <motion.div
                  className="status-passed"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  ✓
                </motion.div>
              )}
              {rule.status === 'failed' && (
                <motion.div
                  className="status-failed"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  ✗
                </motion.div>
              )}
            </div>

            <div className="verification-content">
              <div className="verification-header">
                <span className="rule-id">[{rule.ruleId}]</span>
                <span className="rule-name">{rule.name}</span>
              </div>
              <div className="rule-description">{rule.description}</div>
            </div>

            {rule.timestamp && (
              <div className="verification-timestamp">
                {rule.timestamp}
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        className="verification-stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="stat-item">
          <span className="stat-icon">✓</span>
          <span className="stat-text">PASSED: {passedCount}</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-icon">⟳</span>
          <span className="stat-text">PENDING: {rules.filter(r => r.status === 'pending').length}</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-icon">✗</span>
          <span className="stat-text">FAILED: {failedCount}</span>
        </div>
      </motion.div>

      {/* Guardrail Warning */}
      <AnimatePresence>
        {guardRailsTriggered && (
          <motion.div
            className="guardrail-warning"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="warning-header">
              <span className="warning-icon">⚠️</span>
              <h3>🚨 COMPLIANCE GUARDRAIL TRIGGERED</h3>
            </div>
            <div className="warning-content">
              <p className="warning-title">Rule 312 Failure: Revenue Inflation Detected</p>
              <div className="warning-details">
                <div className="detail-row">
                  <span className="detail-label">Self-Declared Revenue:</span>
                  <span className="detail-value crimson">₹50,00,000</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">GST Filed Revenue:</span>
                  <span className="detail-value amber">₹32,00,000</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Discrepancy:</span>
                  <span className="detail-value crimson">36%</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Probability of Inflation:</span>
                  <span className="detail-value crimson">94.2%</span>
                </div>
              </div>
              <div className="warning-action">
                <span className="action-label">STATUS:</span>
                <span className="action-value">FLAGGED FOR HUMAN REVIEW</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audit Trail Button */}
      <motion.button
        className={`audit-trail-button ${auditTrailGenerated ? 'generated' : ''}`}
        onClick={onGenerateAuditTrail}
        disabled={!guardRailsTriggered}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileHover={guardRailsTriggered ? { scale: 1.02 } : {}}
        whileTap={guardRailsTriggered ? { scale: 0.98 } : {}}
      >
        <span>📥</span>
        <span>{auditTrailGenerated ? 'AUDIT TRAIL GENERATED ✓' : 'GENERATE IMMUTABLE AUDIT TRAIL'}</span>
      </motion.button>
    </div>
  )
}

export default CenterPanel
