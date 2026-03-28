import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import '../styles/ComplianceFramework.css'
import type { ComplianceFramework } from '../types'

interface ComplianceFrameworkProps {
  isProcessing: boolean
}

const ComplianceFrameworkComponent: React.FC<ComplianceFrameworkProps> = ({ isProcessing }) => {
  const [frameworks, setFrameworks] = useState<ComplianceFramework[]>([
    {
      id: '1',
      name: 'RBI Credit Policy Compliance',
      standard: 'RBI',
      status: 'non-compliance',
      score: 45,
      checks: [
        {
          id: 'rbi-1',
          category: 'Debt-to-Income',
          rule: 'DTI Ratio ≤ 50%',
          status: 'fail',
          weight: 0.25,
          riskLevel: 'high',
          evidence: 'DTI: 68% (threshold: 50%)',
        },
        {
          id: 'rbi-2',
          category: 'Collateral Coverage',
          rule: 'LTV ≤ 80%',
          status: 'pass',
          weight: 0.25,
          riskLevel: 'low',
          evidence: 'LTV: 72%',
        },
        {
          id: 'rbi-3',
          category: 'Credit History',
          rule: 'Default history check',
          status: 'exception',
          weight: 0.25,
          riskLevel: 'medium',
          evidence: 'Unable to verify: Credit bureau data incomplete',
        },
        {
          id: 'rbi-4',
          category: 'Sector Exposure',
          rule: 'Sector allocation limits',
          status: 'pass',
          weight: 0.25,
          riskLevel: 'low',
          evidence: 'Retail: 32%, SME: 18%, Agriculture: 9%',
        },
      ],
    },
    {
      id: '2',
      name: 'KYC/AML Compliance',
      standard: 'KYC/AML',
      status: 'compliance',
      score: 88,
      checks: [
        {
          id: 'kyc-1',
          category: 'Identity Verification',
          rule: 'Valid PAN/Aadhaar',
          status: 'pass',
          weight: 0.3,
          riskLevel: 'low',
          evidence: 'PAN verified, Aadhaar linked',
        },
        {
          id: 'kyc-2',
          category: 'PEP Screening',
          rule: 'No PEP records found',
          status: 'pass',
          weight: 0.25,
          riskLevel: 'low',
          evidence: 'Cross-checked with FATF & UN lists',
        },
        {
          id: 'kyc-3',
          category: 'Sanctions List',
          rule: 'OFAC sanctions check',
          status: 'pass',
          weight: 0.25,
          riskLevel: 'low',
          evidence: 'No matches in US Treasury list',
        },
        {
          id: 'kyc-4',
          category: 'Source of Funds',
          rule: 'Legitimate source verification',
          status: 'exception',
          weight: 0.2,
          riskLevel: 'medium',
          evidence: 'Pending additional documentation',
        },
      ],
    },
    {
      id: '3',
      name: 'IFRS 9 Compliance',
      standard: 'IFRS',
      status: 'compliance',
      score: 72,
      checks: [
        {
          id: 'ifrs-1',
          category: 'ECL Calculation',
          rule: 'Expected Credit Loss staging',
          status: 'pass',
          weight: 0.4,
          riskLevel: 'low',
          evidence: 'Stage 1: Classified appropriately',
        },
        {
          id: 'ifrs-2',
          category: 'Provisioning',
          rule: 'Adequate reserves',
          status: 'pass',
          weight: 0.3,
          riskLevel: 'low',
          evidence: 'Reserve: 2.5% of exposure',
        },
        {
          id: 'ifrs-3',
          category: 'Fair Value',
          rule: 'Fair value measurement',
          status: 'exception',
          weight: 0.3,
          riskLevel: 'medium',
          evidence: 'Fair value to be determined post-approval',
        },
      ],
    },
    {
      id: '4',
      name: 'Basel III Capital Adequacy',
      standard: 'Basel III',
      status: 'non-compliance',
      score: 52,
      checks: [
        {
          id: 'basel-1',
          category: 'Risk Weight Assignment',
          rule: 'Appropriate risk weighting',
          status: 'fail',
          weight: 0.35,
          riskLevel: 'high',
          evidence: 'Revenue volatility suggests 150% risk weight vs 100% assigned',
        },
        {
          id: 'basel-2',
          category: 'CAR Maintenance',
          rule: 'CAR ≥ 11.5%',
          status: 'pass',
          weight: 0.35,
          riskLevel: 'low',
          evidence: 'Institution CAR: 13.2%',
        },
        {
          id: 'basel-3',
          category: 'Counterparty Risk',
          rule: 'Single counterparty limit',
          status: 'pass',
          weight: 0.3,
          riskLevel: 'low',
          evidence: 'Exposure: 1.8% of CAR',
        },
      ],
    },
  ])

  useEffect(() => {
    if (!isProcessing) return

    // Simulate compliance checks triggering
    const delays = [500, 1000, 1500, 2000]
    delays.forEach((delay, index) => {
      setTimeout(() => {
        setFrameworks(prev => [...prev])
      }, delay)
    })
  }, [isProcessing])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliance':
        return '#10b981'
      case 'non-compliance':
        return '#ef4444'
      case 'warning':
        return '#f59e0b'
      default:
        return '#6b7280'
    }
  }

  const getCheckStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return '✅'
      case 'fail':
        return '❌'
      case 'exception':
        return '⚠️'
      default:
        return '⏳'
    }
  }

  return (
    <motion.div
      className="compliance-framework-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="compliance-header">
        <h3>📋 REGULATORY COMPLIANCE FRAMEWORK</h3>
        <span className="framework-meta">Real-time Multi-Standard Compliance Tracking</span>
      </div>

      <div className="frameworks-grid">
        {frameworks.map((framework, fIndex) => (
          <motion.div
            key={framework.id}
            className={`framework-card status-${framework.status}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + fIndex * 0.1 }}
          >
            {/* Framework Header */}
            <div className="framework-header-item">
              <div className="framework-title">
                <div
                  className="status-dot"
                  style={{ backgroundColor: getStatusColor(framework.status) }}
                />
                <div>
                  <h4>{framework.name}</h4>
                  <span className="framework-standard">{framework.standard} Standards</span>
                </div>
              </div>
              <motion.div
                className="compliance-score"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7 + fIndex * 0.1 }}
              >
                <span className="score-value">{framework.score}%</span>
              </motion.div>
            </div>

            {/* Score Bar */}
            <div className="compliance-bar-container">
              <motion.div
                className="compliance-bar"
                initial={{ width: 0 }}
                animate={{ width: `${framework.score}%` }}
                transition={{ delay: 0.8 + fIndex * 0.1, duration: 0.8 }}
                style={{
                  backgroundColor:
                    framework.score >= 80
                      ? '#10b981'
                      : framework.score >= 60
                        ? '#f59e0b'
                        : '#ef4444',
                }}
              />
            </div>

            {/* Checks */}
            <div className="checks-list">
              {framework.checks.map((check, cIndex) => (
                <motion.div
                  key={check.id}
                  className={`check-item check-status-${check.status}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + fIndex * 0.1 + cIndex * 0.05 }}
                >
                  <div className="check-icon">{getCheckStatusIcon(check.status)}</div>
                  <div className="check-info">
                    <div className="check-rule">{check.rule}</div>
                    <div className="check-category">{check.category}</div>
                  </div>
                  <div className={`risk-badge risk-${check.riskLevel}`}>{check.riskLevel}</div>
                </motion.div>
              ))}
            </div>

            {/* Status Badge */}
            <div className={`status-badge status-${framework.status}`}>
              {framework.status === 'compliance' && '✅ COMPLIANT'}
              {framework.status === 'non-compliance' && '❌ NON-COMPLIANT'}
              {framework.status === 'warning' && '⚠️ CONDITIONAL'}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <motion.div
        className="compliance-summary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="summary-stat">
          <span className="stat-label">Frameworks Checked</span>
          <span className="stat-value">{frameworks.length}</span>
        </div>
        <div className="summary-stat">
          <span className="stat-label">Compliance Rate</span>
          <span className="stat-value">
            {Math.round(
              (frameworks.filter(f => f.status === 'compliance').length / frameworks.length) * 100
            )}
            %
          </span>
        </div>
        <div className="summary-stat">
          <span className="stat-label">Critical Issues</span>
          <span className="stat-value critical">
            {frameworks.reduce((acc, f) => acc + f.checks.filter(c => c.status === 'fail').length, 0)}
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ComplianceFrameworkComponent
