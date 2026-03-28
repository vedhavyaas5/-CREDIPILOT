import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import '../styles/ForensicAnalysis.css'
import type { ForensicAnalysis } from '../types'

interface ForensicAnalysisProps {
  isProcessing: boolean
}

const ForensicAnalysis: React.FC<ForensicAnalysisProps> = ({ isProcessing }) => {
  const [analysis, setAnalysis] = useState<ForensicAnalysis>({
    documentHash: '',
    fingerprint: '',
    anomalies: [],
    authenticityScore: 0,
    tamperedSections: [],
  })

  useEffect(() => {
    if (!isProcessing) return

    // Simulate forensic analysis
    setTimeout(() => {
      setAnalysis({
        documentHash: 'sha256:a3f5c8e1d2b4f9c7e3a1b5d9f2c4e8a1',
        fingerprint: 'FP-2024-GST-33AABCT1234D1Z5-FORENSIC',
        authenticityScore: 87,
        tamperedSections: ['Section 2.1: Revenue figures modified', 'Section 3.4: Date stamp altered'],
        anomalies: [
          {
            type: 'Metadata Discrepancy',
            location: 'Header: Created Date',
            severity: 'warning',
            description: 'PDF creation date (2024-03-25) predates claimed document date (2024-03-26)',
          },
          {
            type: 'OCR Anomaly',
            location: 'Page 2, Para 3',
            severity: 'critical',
            description: 'Font inconsistency detected: Text uses mixed encoding (UTF-8 + Latin-1)',
          },
          {
            type: 'Content Mutation',
            location: 'Revenue Table',
            severity: 'critical',
            description: 'Numbers appear to be overlaid text. Original value: ₹32L, Current: ₹50L',
          },
          {
            type: 'Digital Signature Issue',
            location: 'Certificate Chain',
            severity: 'critical',
            description: 'Document signed but signature certificate expired on 2024-01-15',
          },
          {
            type: 'Compression Artifact',
            location: 'Image Sections',
            severity: 'warning',
            description: 'JPEG re-compression artifacts suggest multiple save cycles',
          },
        ],
      })
    }, 2000)
  }, [isProcessing])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return '#ef4444'
      case 'high':
        return '#f97316'
      case 'warning':
        return '#f59e0b'
      default:
        return '#10b981'
    }
  }

  return (
    <motion.div
      className="forensic-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="forensic-header">
        <h3>🔬 ADVANCED FORENSIC ANALYSIS ENGINE</h3>
        <span className="forensic-meta">Real-time Document Integrity Verification</span>
      </div>

      {/* Document Fingerprint */}
      {analysis.fingerprint && (
        <motion.div
          className="fingerprint-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h4>Document Fingerprint & Hash</h4>
          <div className="fingerprint-display">
            <div className="hash-item">
              <span className="hash-label">SHA256:</span>
              <code className="hash-value">{analysis.documentHash}</code>
              <span className="copy-icon">📋</span>
            </div>
            <div className="hash-item">
              <span className="hash-label">Forensic ID:</span>
              <code className="hash-value">{analysis.fingerprint}</code>
              <span className="copy-icon">📋</span>
            </div>
          </div>

          <div className="authenticity-score">
            <span className="score-label">Document Authenticity Score</span>
            <motion.div
              className="score-bar"
              initial={{ width: 0 }}
              animate={{ width: `${analysis.authenticityScore}%` }}
              transition={{ delay: 0.6, duration: 1 }}
              style={{
                backgroundColor: analysis.authenticityScore > 80 ? '#10b981' : '#ef4444',
              }}
            >
              <span className="score-text">{analysis.authenticityScore}%</span>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Anomalies Detection */}
      <div className="anomalies-section">
        <h4>🚨 Detected Anomalies & Integrity Issues</h4>
        <div className="anomalies-list">
          {analysis.anomalies.map((anomaly, index) => (
            <motion.div
              key={index}
              className={`anomaly-card severity-${anomaly.severity}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <div className="anomaly-header">
                <span
                  className="severity-indicator"
                  style={{ backgroundColor: getSeverityColor(anomaly.severity) }}
                />
                <span className="anomaly-type">{anomaly.type}</span>
                <span className="severity-label">{anomaly.severity.toUpperCase()}</span>
              </div>
              <div className="anomaly-location">
                <strong>📍 Location:</strong> {anomaly.location}
              </div>
              <div className="anomaly-description">{anomaly.description}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tampered Sections */}
      {analysis.tamperedSections.length > 0 && (
        <motion.div
          className="tampered-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <h4>🔴 Potential Document Tampering Detected</h4>
          <div className="tampered-list">
            {analysis.tamperedSections.map((section, index) => (
              <motion.div
                key={index}
                className="tampered-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 + index * 0.1 }}
              >
                <span className="tamper-icon">⚠️</span>
                <span className="tamper-text">{section}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Forensic Recommendations */}
      <motion.div
        className="forensic-recommendations"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <h4>Recommendations</h4>
        <ul className="recommendations-list">
          <li>🔐 Request original PDF with embedded digital signature</li>
          <li>📸 Require physical document verification (KYC process)</li>
          <li>🔍 Escalate to Manual Fraud Investigation Team</li>
          <li>📋 Cross-reference with GST Network original filing</li>
        </ul>
      </motion.div>
    </motion.div>
  )
}

export default ForensicAnalysis
