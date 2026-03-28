import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './LeftPanel.css'

interface LeftPanelProps {
  isProcessing: boolean
}

interface Document {
  id: string
  name: string
  type: string
  timestamp: string
}

interface OracleIntegration {
  id: string
  name: string
  status: 'connected' | 'disconnected' | 'pending'
  lastCheck: string
}

const LeftPanel: React.FC<LeftPanelProps> = ({ isProcessing }) => {
  const [documents] = useState<Document[]>([
    { id: '1', name: 'Bank_Statement_Q3.pdf', type: 'Bank Statement', timestamp: '2024-03-26 14:32' },
    { id: '2', name: 'Self_Declared_Revenue.pdf', type: 'Revenue Declaration', timestamp: '2024-03-26 14:31' },
    { id: '3', name: 'GST_Returns_FY22-23.pdf', type: 'GST Filing', timestamp: '2024-03-26 14:30' },
    { id: '4', name: 'Balance_Sheet_2023.pdf', type: 'Financial Statement', timestamp: '2024-03-26 14:29' },
  ])

  const [oracleIntegrations] = useState<OracleIntegration[]>([
    { id: 'mca', name: 'MCA (Govt)', status: 'connected', lastCheck: '2s ago' },
    { id: 'gst', name: 'GST Network', status: 'connected', lastCheck: '1s ago' },
    { id: 'equifax', name: 'Equifax Credit Bureau', status: 'connected', lastCheck: 'now' },
  ])

  return (
    <div className="left-panel">
      {/* Documents Section */}
      <motion.div
        className="panel-section documents-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="section-header">
          <span className="section-icon">📄</span>
          <h3>INGESTED DOCUMENTS</h3>
          <span className="doc-count">{documents.length}</span>
        </div>

        <div className="documents-list">
          {documents.map((doc, index) => (
            <motion.div
              key={doc.id}
              className={`document-item ${isProcessing ? 'processing' : ''}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.08 }}
              whileHover={{ x: 4 }}
            >
              <div className="doc-icon">📄</div>
              <div className="doc-info">
                <div className="doc-name">{doc.name}</div>
                <div className="doc-meta">
                  <span className="doc-type">{doc.type}</span>
                  <span className="doc-time">{doc.timestamp}</span>
                </div>
              </div>
              {isProcessing && (
                <div className="doc-spinner">
                  <div className="spinner"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Oracle Integrations Section */}
      <motion.div
        className="panel-section oracle-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="section-header">
          <span className="section-icon">📡</span>
          <h3>EXTERNAL ORACLE INTEGRATIONS</h3>
        </div>

        <div className="oracle-list">
          {oracleIntegrations.map((integration, index) => (
            <motion.div
              key={integration.id}
              className="oracle-item"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <div className="oracle-header">
                <div className="oracle-left">
                  <div
                    className={`status-light ${integration.status}`}
                    style={{
                      animation: integration.status === 'connected' ? 'glow 2s ease-in-out infinite' : 'none',
                    }}
                  ></div>
                  <span className="oracle-name">{integration.name}</span>
                </div>
                <span className={`oracle-status ${integration.status}`}>
                  {integration.status.toUpperCase()}
                </span>
              </div>

              <div className="oracle-details">
                <span className="oracle-detail-label">Last Check:</span>
                <span className="oracle-detail-value">{integration.lastCheck}</span>
              </div>

              <div className="oracle-bar">
                {integration.status === 'connected' && (
                  <motion.div
                    className="oracle-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, ease: 'easeInOut', repeat: Infinity }}
                  ></motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="oracle-summary">
          <div className="summary-stat">
            <span className="stat-label">Active Connections</span>
            <span className="stat-value">{oracleIntegrations.filter(o => o.status === 'connected').length}/{oracleIntegrations.length}</span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Data Sync</span>
            <span className="stat-value">REAL-TIME</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default LeftPanel
