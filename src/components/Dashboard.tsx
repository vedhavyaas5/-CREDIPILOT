import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LeftPanel from './LeftPanel'
import CenterPanel from './CenterPanel'
import RightPanel from './RightPanel'
import RiskScoring from './RiskScoring'
import ForensicAnalysis from './ForensicAnalysis'
import ComplianceFramework from './ComplianceFramework'
import Analytics from './Analytics'
import BlockchainAudit from './BlockchainAudit'
import DataUpload from './DataUpload'
import ResultsDashboard from './ResultsDashboard'
import PortfolioAnalytics from './PortfolioAnalytics'
import StressLab from './StressLab'
import './Dashboard.css'

interface ApplicantResult {
  id: string
  applicantName: string
  applicantId: string
  sector?: string
  riskScore: number
  overallStatus: 'approved' | 'flagged' | 'rejected'
  complianceScore: number
  fraudRisk: number
  verificationStatus: 'verified' | 'discrepancy' | 'failed'
  recommendedAmount: number
  interestRate: number
  analysisTime: string
}

interface DashboardState {
  isProcessing: boolean
  guardRailsTriggered: boolean
  auditTrailGenerated: boolean
  activeTab: 'overview' | 'risk' | 'forensic' | 'compliance' | 'analytics' | 'audit' | 'batch-upload' | 'batch-results' | 'portfolio-analytics' | 'stress-lab'
  batchResults: ApplicantResult[]
  batchProcessing: boolean
}

const Dashboard: React.FC = () => {
  const [dashboardState, setDashboardState] = useState<DashboardState>({
    isProcessing: false,
    guardRailsTriggered: false,
    auditTrailGenerated: false,
    activeTab: 'overview',
    batchResults: [],
    batchProcessing: false,
  })

  const handleBatchDataUpload = (uploadedData: any[]) => {
    if (!uploadedData.length) {
      setDashboardState(prev => ({
        ...prev,
        batchResults: [],
        batchProcessing: false,
        activeTab: 'batch-upload',
      }))
      return
    }

    // Start batch analysis
    setDashboardState(prev => ({
      ...prev,
      batchProcessing: true,
    }))

    // Simulate analysis completion and use uploaded calculated results with normalization
    setTimeout(() => {
      const normalizedResults: ApplicantResult[] = uploadedData.map((item, idx) => ({
        id: item.id || `APP-${Date.now()}-${idx}`,
        applicantName: item.applicantName || `Applicant ${idx + 1}`,
        applicantId: item.applicantId || `AUTO-${idx + 1}`,
        sector: item.sector || 'Other',
        riskScore: Number(item.riskScore ?? 50),
        overallStatus: item.overallStatus || 'flagged',
        complianceScore: Number(item.complianceScore ?? 70),
        fraudRisk: Number(item.fraudRisk ?? 20),
        verificationStatus: item.verificationStatus || 'discrepancy',
        recommendedAmount: Number(item.recommendedAmount ?? item.loanAmount ?? 0),
        interestRate:
          Number(item.interestRate) <= 1
            ? Number((Number(item.interestRate) * 100).toFixed(2))
            : Number(item.interestRate ?? 12),
        analysisTime: item.analysisTime || `${Math.floor(Math.random() * 30) + 20}s`,
      }))

      setDashboardState(prev => ({
        ...prev,
        batchResults: normalizedResults,
        batchProcessing: false,
        activeTab: 'batch-results',
      }))
    }, 1400)
  }

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    console.log(`Exporting batch results as ${format.toUpperCase()}`)
    // Export logic will be implemented here
    if (format === 'csv') {
      exportAsCSV(dashboardState.batchResults)
    }
  }

  const exportAsCSV = (results: ApplicantResult[]) => {
    const headers = [
      'Applicant Name',
      'Applicant ID',
      'Risk Score',
      'Overall Status',
      'Compliance Score',
      'Fraud Risk',
      'Verification Status',
      'Recommended Amount',
      'Interest Rate',
      'Analysis Time',
    ]

    const rows = results.map(r => [
      r.applicantName,
      r.applicantId,
      r.riskScore,
      r.overallStatus,
      r.complianceScore,
      r.fraudRisk,
      r.verificationStatus,
      `₹${r.recommendedAmount.toLocaleString()}`,
      `${r.interestRate.toFixed(2)}%`,
      r.analysisTime,
    ])

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `batch-results-${Date.now()}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleStartAnalysis = () => {
    setDashboardState(prev => ({
      ...prev,
      isProcessing: true,
      guardRailsTriggered: false,
      auditTrailGenerated: false,
    }))

    // Simulate analysis completion after 3.5 seconds
    setTimeout(() => {
      setDashboardState(prev => ({
        ...prev,
        guardRailsTriggered: true,
      }))
    }, 3500)
  }

  const handleGenerateAuditTrail = () => {
    setDashboardState(prev => ({
      ...prev,
      auditTrailGenerated: true,
    }))

    // Reset after 2 seconds
    setTimeout(() => {
      setDashboardState(prev => ({
        ...prev,
        auditTrailGenerated: false,
      }))
    }, 2000)
  }

  const setActiveTab = (tab: DashboardState['activeTab']) => {
    setDashboardState(prev => ({
      ...prev,
      activeTab: tab,
    }))
  }

  return (
    <motion.div
      className="dashboard-advanced"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Premium Header */}
      <header className="dashboard-header-premium">
        <div className="header-left">
          <h1 className="logo-premium">
            <span className="logo-icon">⚙️</span>
            <span className="logo-text">CREDIPILOT</span>
            <span className="logo-subtitle">GenAI Credit Underwriting Platform</span>
          </h1>
          <div className="status-badge">
            <span className={`status-dot ${dashboardState.isProcessing ? 'processing' : 'ready'}`} />
            <span className="status-text">
              {dashboardState.isProcessing ? 'VERIFYING IN PROGRESS' : 'READY FOR ANALYSIS'}
            </span>
          </div>
        </div>

        <div className="header-right">
          <motion.button
            className={`btn-analyze ${dashboardState.isProcessing ? 'active' : ''}`}
            onClick={handleStartAnalysis}
            disabled={dashboardState.isProcessing}
            whileHover={{ scale: dashboardState.isProcessing ? 1 : 1.05 }}
            whileTap={{ scale: dashboardState.isProcessing ? 1 : 0.95 }}
          >
            <span className="btn-icon">{dashboardState.isProcessing ? '⏳' : '🚀'}</span>
            {dashboardState.isProcessing ? 'ANALYSIS IN PROGRESS...' : 'START VERIFICATION'}
          </motion.button>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="tab-navigation">
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
          whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
        >
          <span className="tab-icon">📊</span>
          <span className="tab-label">Dashboard Overview</span>
        </motion.button>
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'batch-upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('batch-upload')}
          whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
        >
          <span className="tab-icon">📁</span>
          <span className="tab-label">Batch Upload</span>
        </motion.button>
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'batch-results' ? 'active' : ''}`}
          onClick={() => setActiveTab('batch-results')}
          whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
        >
          <span className="tab-icon">📋</span>
          <span className="tab-label">Batch Results</span>
        </motion.button>
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'portfolio-analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('portfolio-analytics')}
          whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
        >
          <span className="tab-icon">📈</span>
          <span className="tab-label">Portfolio Analytics</span>
        </motion.button>
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'stress-lab' ? 'active' : ''}`}
          onClick={() => setActiveTab('stress-lab')}
          whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.12)' }}
        >
          <span className="tab-icon">🧪</span>
          <span className="tab-label">Stress Lab</span>
        </motion.button>
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'risk' ? 'active' : ''}`}
          onClick={() => setActiveTab('risk')}
          whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
        >
          <span className="tab-icon">🎯</span>
          <span className="tab-label">Risk Scoring</span>
        </motion.button>
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'forensic' ? 'active' : ''}`}
          onClick={() => setActiveTab('forensic')}
          whileHover={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}
        >
          <span className="tab-icon">🔬</span>
          <span className="tab-label">Forensic Analysis</span>
        </motion.button>
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'compliance' ? 'active' : ''}`}
          onClick={() => setActiveTab('compliance')}
          whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
        >
          <span className="tab-icon">📋</span>
          <span className="tab-label">Compliance</span>
        </motion.button>
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
          whileHover={{ backgroundColor: 'rgba(139, 92, 246, 0.1)' }}
        >
          <span className="tab-icon">📈</span>
          <span className="tab-label">Analytics</span>
        </motion.button>
        <motion.button
          className={`tab-btn ${dashboardState.activeTab === 'audit' ? 'active' : ''}`}
          onClick={() => setActiveTab('audit')}
          whileHover={{ backgroundColor: 'rgba(88, 28, 135, 0.1)' }}
        >
          <span className="tab-icon">⛓️</span>
          <span className="tab-label">Audit Trail</span>
        </motion.button>
      </nav>

      {/* Content Area */}
      <div className="dashboard-content-advanced">
        <AnimatePresence mode="wait">
          {/* Overview Tab - Original 3-panel layout */}
          {dashboardState.activeTab === 'overview' && (
            <motion.div
              key="overview"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="three-panel-layout">
                <motion.div
                  className="left-panel-wrapper"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  <LeftPanel isProcessing={dashboardState.isProcessing} />
                </motion.div>

                <motion.div
                  className="center-panel-wrapper"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <CenterPanel
                    isProcessing={dashboardState.isProcessing}
                    guardRailsTriggered={dashboardState.guardRailsTriggered}
                    onGenerateAuditTrail={handleGenerateAuditTrail}
                    auditTrailGenerated={dashboardState.auditTrailGenerated}
                  />
                </motion.div>

                <motion.div
                  className="right-panel-wrapper"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <RightPanel isProcessing={dashboardState.isProcessing} />
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Risk Scoring Tab */}
          {dashboardState.activeTab === 'risk' && (
            <motion.div
              key="risk"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <RiskScoring isProcessing={dashboardState.isProcessing} />
            </motion.div>
          )}

          {/* Forensic Analysis Tab */}
          {dashboardState.activeTab === 'forensic' && (
            <motion.div
              key="forensic"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ForensicAnalysis isProcessing={dashboardState.isProcessing} />
            </motion.div>
          )}

          {/* Compliance Tab */}
          {dashboardState.activeTab === 'compliance' && (
            <motion.div
              key="compliance"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ComplianceFramework isProcessing={dashboardState.isProcessing} />
            </motion.div>
          )}

          {/* Analytics Tab */}
          {dashboardState.activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Analytics isProcessing={dashboardState.isProcessing} />
            </motion.div>
          )}

          {/* Audit Trail Tab */}
          {dashboardState.activeTab === 'audit' && (
            <motion.div
              key="audit"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <BlockchainAudit isProcessing={dashboardState.isProcessing} />
            </motion.div>
          )}

          {/* Batch Upload Tab */}
          {dashboardState.activeTab === 'batch-upload' && (
            <motion.div
              key="batch-upload"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <DataUpload onDataUpload={handleBatchDataUpload} />
            </motion.div>
          )}

          {/* Batch Results Tab */}
          {dashboardState.activeTab === 'batch-results' && (
            <motion.div
              key="batch-results"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ResultsDashboard
                results={dashboardState.batchResults}
                isLoading={dashboardState.batchProcessing}
                onExport={handleExport}
              />
            </motion.div>
          )}

          {/* Portfolio Analytics Tab */}
          {dashboardState.activeTab === 'portfolio-analytics' && (
            <motion.div
              key="portfolio-analytics"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {dashboardState.batchResults.length > 0 ? (
                <PortfolioAnalytics
                  results={dashboardState.batchResults}
                  isLoading={dashboardState.batchProcessing}
                />
              ) : (
                <div className="empty-message">
                  <span style={{ fontSize: '48px', marginBottom: '16px', display: 'block' }}>📊</span>
                  <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                    Load or upload a dataset to view portfolio analytics
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {/* Stress Lab Tab */}
          {dashboardState.activeTab === 'stress-lab' && (
            <motion.div
              key="stress-lab"
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StressLab
                results={dashboardState.batchResults}
                isLoading={dashboardState.batchProcessing}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Enhanced Footer */}
      <footer className="dashboard-footer-premium">
        <div className="footer-section">
          <div className="footer-item">
            <span className="footer-label">🔒 Security:</span>
            <span className="footer-value">Enterprise Grade</span>
          </div>
          <div className="footer-item">
            <span className="footer-label">🤖 AI Model:</span>
            <span className="footer-value">v3.2 (96.8% Accuracy)</span>
          </div>
          <div className="footer-item">
            <span className="footer-label">📡 System:</span>
            <span className="footer-value">Operational</span>
          </div>
        </div>
        <div className="footer-section">
          <span className="footer-timestamp">{new Date().toLocaleTimeString()}</span>
        </div>
      </footer>
    </motion.div>
  )
}

export default Dashboard
