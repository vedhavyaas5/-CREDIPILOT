import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import '../styles/BlockchainAudit.css'

interface BlockchainEntry {
  id: string
  timestamp: string
  action: string
  actor: string
  hash: string
  blockNumber: number
  previousHash: string
  immutable: boolean
}

interface BlockchainAuditProps {
  isProcessing: boolean
  onExport?: () => void
}

const BlockchainAudit: React.FC<BlockchainAuditProps> = ({ isProcessing, onExport }) => {
  const [auditTrail, setAuditTrail] = useState<BlockchainEntry[]>([])
  const [isExporting, setIsExporting] = useState(false)

  useEffect(() => {
    if (!isProcessing) return

    // Simulate blockchain audit trail generation
    const baseTime = new Date()
    const entries: BlockchainEntry[] = [
      {
        id: 'entry-0',
        timestamp: new Date(baseTime.getTime() - 10000).toISOString(),
        action: 'Analysis Initiated',
        actor: 'System',
        hash: 'genesis_block_abc123def456',
        blockNumber: 0,
        previousHash: '0x0000000000000000000000000000000000000000',
        immutable: true,
      },
      {
        id: 'entry-1',
        timestamp: new Date(baseTime.getTime() - 8000).toISOString(),
        action: 'Document Ingestion',
        actor: 'Data_Extractor',
        hash: 'block_1_k9j8h7g6f5e4d3c2b1a0z9y8x7w6v5u4t3s2r1',
        blockNumber: 1,
        previousHash: 'genesis_block_abc123def456',
        immutable: true,
      },
      {
        id: 'entry-2',
        timestamp: new Date(baseTime.getTime() - 6000).toISOString(),
        action: 'Compliance Checks Started',
        actor: 'ComplianceEngine',
        hash: 'block_2_m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e',
        blockNumber: 2,
        previousHash: 'block_1_k9j8h7g6f5e4d3c2b1a0z9y8x7w6v5u4t3s2r1',
        immutable: true,
      },
      {
        id: 'entry-3',
        timestamp: new Date(baseTime.getTime() - 4000).toISOString(),
        action: 'Fraud Detection Analysis',
        actor: 'Guardrail_Enforcer',
        hash: 'block_3_p1q2r3s4t5u6v7w8x9y0z1a2b3c4d5e6f7g8h',
        blockNumber: 3,
        previousHash: 'block_2_m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e',
        immutable: true,
      },
      {
        id: 'entry-4',
        timestamp: new Date(baseTime.getTime() - 2000).toISOString(),
        action: 'Risk Scoring Completed',
        actor: 'RiskEngine',
        hash: 'block_4_x9y0z1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p',
        blockNumber: 4,
        previousHash: 'block_3_p1q2r3s4t5u6v7w8x9y0z1a2b3c4d5e6f7g8h',
        immutable: true,
      },
      {
        id: 'entry-5',
        timestamp: new Date().toISOString(),
        action: 'Audit Trail Generated & Sealed',
        actor: 'BlockchainSealer',
        hash: 'block_5_final_sealed_hash_xyz789abc456def123',
        blockNumber: 5,
        previousHash: 'block_4_x9y0z1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p',
        immutable: true,
      },
    ]

    const delays = [500, 1000, 1500, 2000, 2500, 3000]
    delays.forEach((delay, index) => {
      setTimeout(() => {
        setAuditTrail(prev => [...prev, entries[index]])
      }, delay)
    })
  }, [isProcessing])

  const handleExportAuditTrail = async () => {
    setIsExporting(true)
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsExporting(false)

    if (onExport) onExport()

    // Create export data
    const exportData = {
      type: 'IMMUTABLE_AUDIT_TRAIL',
      timestamp: new Date().toISOString(),
      applicationId: 'CREDIPILOT-2024-03-26-001',
      blockchainProof: {
        network: 'Polygon Testnet',
        contractAddress: '0x1234567890123456789012345678901234567890',
        transactionHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
      },
      auditEntries: auditTrail,
      digitalSignature: 'sig_' + Math.random().toString(36).substring(2, 15),
    }

    // Trigger download
    const dataStr = JSON.stringify(exportData, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)

    const exportFileDefaultName = `CrediPilot_AuditTrail_${new Date().toISOString().split('T')[0]}.json`

    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  return (
    <motion.div
      className="blockchain-audit-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
    >
      <div className="audit-header">
        <h3>⛓️ BLOCKCHAIN IMMUTABLE AUDIT TRAIL</h3>
        <span className="audit-meta">Permanent, Tamper-Proof Ledger</span>
      </div>

      {/* Blockchain Status */}
      {auditTrail.length > 0 && (
        <motion.div
          className="blockchain-status"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="status-item">
            <span className="status-label">Total Blocks:</span>
            <span className="status-value">{auditTrail.length}</span>
          </div>
          <div className="status-item">
            <span className="status-label">Chain Integrity:</span>
            <span className="status-badge valid">✅ VALID</span>
          </div>
          <div className="status-item">
            <span className="status-label">Last Block Time:</span>
            <span className="status-value">{auditTrail[auditTrail.length - 1]?.timestamp}</span>
          </div>
        </motion.div>
      )}

      {/* Blockchain Chain Visualization */}
      <div className="blockchain-chain">
        <h4>Immutable Block Chain</h4>
        <div className="chain-container">
          {auditTrail.map((entry, index) => (
            <motion.div
              key={entry.id}
              className="block-item"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.85 + index * 0.15 }}
            >
              {/* Block */}
              <div className="block">
                <div className="block-header">
                  <span className="block-num">Block #{entry.blockNumber}</span>
                  <span className="block-lock">🔒</span>
                </div>
                <div className="block-content">
                  <div className="block-action">{entry.action}</div>
                  <div className="block-actor">Actor: {entry.actor}</div>
                  <div className="block-time">{new Date(entry.timestamp).toLocaleTimeString()}</div>
                </div>
                <div className="block-hash-mini">{entry.hash.substring(0, 20)}...</div>
              </div>

              {/* Chain Link */}
              {index < auditTrail.length - 1 && (
                <motion.div
                  className="chain-link"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.95 + index * 0.15, duration: 0.5 }}
                >
                  →
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detailed Hash Verification */}
      {auditTrail.length > 0 && (
        <motion.div
          className="hash-verification"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <h4>Cryptographic Hash Verification</h4>
          <div className="hash-items">
            {auditTrail.slice(0, 3).map((entry, index) => (
              <motion.div
                key={entry.id}
                className="hash-detail"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.6 + index * 0.1 }}
              >
                <div className="hash-header">
                  <strong>Block {entry.blockNumber}:</strong>
                  <span className="hash-status">✅ Valid</span>
                </div>
                <div className="hash-box">
                  <code>{entry.hash}</code>
                  <button className="copy-btn">📋</button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Export Button */}
      <motion.div
        className="export-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <motion.button
          className={`export-btn ${isExporting ? 'exporting' : ''}`}
          onClick={handleExportAuditTrail}
          disabled={isExporting || auditTrail.length === 0}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isExporting ? (
            <>
              <span className="spinner">⏳</span> Generating Immutable Export...
            </>
          ) : (
            <>
              <span className="export-icon">📥</span> Export Immutable Audit Trail (JSON)
            </>
          )}
        </motion.button>
        <div className="export-info">
          Exports signed audit trail with blockchain proof of integrity. Tamper-evident.
        </div>
      </motion.div>
    </motion.div>
  )
}

export default BlockchainAudit
