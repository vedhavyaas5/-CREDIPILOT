import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './RightPanel.css'

interface RightPanelProps {
  isProcessing: boolean
}

interface LogEntry {
  id: string
  timestamp: string
  agent: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
}

const RightPanel: React.FC<RightPanelProps> = ({ isProcessing }) => {
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: '0',
      timestamp: '14:32:01',
      agent: 'SYSTEM',
      message: 'CrediPilot Agent Engine initialized.',
      type: 'info',
    },
  ])

  const logsEndRef = useRef<HTMLDivElement>(null)

  const simulatedLogs: Array<{ delay: number; entry: LogEntry }> = [
    {
      delay: 300,
      entry: {
        id: '1',
        timestamp: '14:32:15',
        agent: 'Data_Extractor',
        message: 'pulled ₹50,00,000 from Self_Declared_Revenue.pdf (Confidence: 99%)',
        type: 'success',
      },
    },
    {
      delay: 900,
      entry: {
        id: '2',
        timestamp: '14:32:21',
        agent: 'Verification',
        message: 'queried GST Verification Gateway for GSTIN 33AABCT1234D1Z5',
        type: 'info',
      },
    },
    {
      delay: 1500,
      entry: {
        id: '3',
        timestamp: '14:32:27',
        agent: 'Verification',
        message: 'received ₹32,00,000 from GST Network.',
        type: 'success',
      },
    },
    {
      delay: 2100,
      entry: {
        id: '4',
        timestamp: '14:32:33',
        agent: 'DataReconciliation',
        message: 'comparing declared vs filed: 50L vs 32L | Discrepancy: 36%',
        type: 'warning',
      },
    },
    {
      delay: 2700,
      entry: {
        id: '5',
        timestamp: '14:32:39',
        agent: 'Guardrail_Enforcer',
        message: 'Rule 312 TRIGGERED: Revenue Inflation Probability 94.2%',
        type: 'error',
      },
    },
    {
      delay: 3400,
      entry: {
        id: '6',
        timestamp: '14:32:45',
        agent: 'Guardrail_Enforcer',
        message: 'halting automatic approval. Flagging for Human Review.',
        type: 'error',
      },
    },
    {
      delay: 4000,
      entry: {
        id: '7',
        timestamp: '14:32:51',
        agent: 'AuditLogger',
        message: 'complete audit trail prepared for export.',
        type: 'info',
      },
    },
  ]

  // Simulate log streaming when processing
  useEffect(() => {
    if (!isProcessing) {
      // Reset logs
      setLogs([
        {
          id: '0',
          timestamp: '14:32:01',
          agent: 'SYSTEM',
          message: 'CrediPilot Agent Engine initialized.',
          type: 'info',
        },
      ])
      return
    }

    const timeouts = simulatedLogs.map(({ delay, entry }) =>
      setTimeout(() => {
        setLogs(prevLogs => [...prevLogs, entry])
      }, delay)
    )

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout))
    }
  }, [isProcessing])

  // Auto-scroll to bottom
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div className="right-panel">
      <motion.div
        className="audit-log-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <span className="header-icon">🖥️</span>
        <h3>AGENT AUDIT LOG</h3>
      </motion.div>

      <motion.div
        className="console-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="console-logs">
          {logs.map((log, index) => (
            <motion.div
              key={log.id}
              className={`log-entry log-${log.type}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              <span className="log-timestamp">[{log.timestamp}]</span>
              <span className="log-agent">{log.agent}</span>
              <span className="log-separator">→</span>
              <span className="log-message">{log.message}</span>
            </motion.div>
          ))}
          <div ref={logsEndRef} />
        </div>
      </motion.div>

      {/* Log Stats */}
      <motion.div
        className="log-stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="stat">
          <span className="stat-key">Total Events:</span>
          <span className="stat-value">{logs.length}</span>
        </div>
        <div className="stat">
          <span className="stat-key">Agents Active:</span>
          <span className="stat-value">7</span>
        </div>
        <div className="stat">
          <span className="stat-key">Status:</span>
          <span className={`stat-value ${isProcessing ? 'active' : 'idle'}`}>
            {isProcessing ? 'RUNNING' : 'IDLE'}
          </span>
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        className="log-legend"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="legend-title">LOG TYPES</div>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-dot info"></span>
            <span className="legend-text">INFO</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot success"></span>
            <span className="legend-text">SUCCESS</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot warning"></span>
            <span className="legend-text">WARNING</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot error"></span>
            <span className="legend-text">ERROR</span>
          </div>
        </div>
      </motion.div>

      {/* Status Indicator */}
      <motion.div
        className="right-panel-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <div className={`footer-indicator ${isProcessing ? 'active' : ''}`}>
          <div className="indicator-pulse"></div>
          <span className="indicator-label">
            {isProcessing ? 'PROCESSING LIVE' : 'AWAITING INPUT'}
          </span>
        </div>
      </motion.div>
    </div>
  )
}

export default RightPanel
