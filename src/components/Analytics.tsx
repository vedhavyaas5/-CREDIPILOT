import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import '../styles/Analytics.css'

interface AnalyticsData {
  timeRange: string
  avgProcessingTime: number
  successRate: number
  complianceRate: number
  flaggedApplications: number
  trends: Array<{ time: string; value: number; metric: string }>
}

interface AnalyticsProps {
  isProcessing: boolean
}

const Analytics: React.FC<AnalyticsProps> = ({ isProcessing }) => {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    timeRange: 'Last 30 Days',
    avgProcessingTime: 0,
    successRate: 0,
    complianceRate: 0,
    flaggedApplications: 0,
    trends: [],
  })

  useEffect(() => {
    if (!isProcessing) return

    // Simulate analytics data aggregation
    setTimeout(() => {
      const trendData = Array.from({ length: 30 }, (_, i) => ({
        time: `Day ${i + 1}`,
        value: Math.floor(Math.random() * 40 + 60),
        metric: 'Compliance Rate',
      }))

      setAnalytics({
        timeRange: 'Last 30 Days',
        avgProcessingTime: 4.2,
        successRate: 76,
        complianceRate: 71,
        flaggedApplications: 23,
        trends: trendData,
      })
    }, 1000)
  }, [isProcessing])

  return (
    <motion.div
      className="analytics-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <div className="analytics-header">
        <h3>📊 REAL-TIME ANALYTICS DASHBOARD</h3>
        <span className="analytics-period">{analytics.timeRange}</span>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <motion.div
          className="kpi-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <div className="kpi-icon">⚡</div>
          <div className="kpi-content">
            <div className="kpi-label">Avg Processing Time</div>
            <motion.div
              className="kpi-value"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              {analytics.avgProcessingTime}s
            </motion.div>
            <div className="kpi-trend">↓ 12% faster than 7 days ago</div>
          </div>
        </motion.div>

        <motion.div
          className="kpi-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="kpi-icon">✅</div>
          <div className="kpi-content">
            <div className="kpi-label">Approval Success Rate</div>
            <motion.div
              className="kpi-value positive"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.9 }}
            >
              {analytics.successRate}%
            </motion.div>
            <div className="kpi-trend">↑ 8% week-over-week</div>
          </div>
        </motion.div>

        <motion.div
          className="kpi-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <div className="kpi-icon">🛡️</div>
          <div className="kpi-content">
            <div className="kpi-label">Compliance Rate</div>
            <motion.div
              className="kpi-value warning"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1 }}
            >
              {analytics.complianceRate}%
            </motion.div>
            <div className="kpi-trend">↓ 3% (RBI guideline updates)</div>
          </div>
        </motion.div>

        <motion.div
          className="kpi-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="kpi-icon">🚩</div>
          <div className="kpi-content">
            <div className="kpi-label">Flagged for Review</div>
            <motion.div
              className="kpi-value critical"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.1 }}
            >
              {analytics.flaggedApplications}
            </motion.div>
            <div className="kpi-trend">Pending human audit</div>
          </div>
        </motion.div>
      </div>

      {/* Compliance Trend Chart */}
      <motion.div
        className="trend-chart"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <h4>Compliance Rate Trend (30 Days)</h4>
        <div className="chart-container">
          <div className="chart-bars">
            {analytics.trends.map((point, index) => (
              <motion.div
                key={index}
                className="chart-bar-wrapper"
                initial={{ height: 0 }}
                animate={{ height: '100%' }}
                transition={{ delay: 1.3 + index * 0.02, duration: 0.5 }}
              >
                <motion.div
                  className="chart-bar"
                  initial={{ height: 0 }}
                  animate={{ height: `${point.value}%` }}
                  transition={{ delay: 1.3 + index * 0.02, duration: 0.5 }}
                  style={{
                    backgroundColor:
                      point.value >= 80
                        ? '#10b981'
                        : point.value >= 60
                          ? '#f59e0b'
                          : '#ef4444',
                  }}
                />
              </motion.div>
            ))}
          </div>
          <div className="chart-labels">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </motion.div>

      {/* Model Performance Metrics */}
      <motion.div
        className="model-metrics"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <h4>AI Model Performance Metrics</h4>
        <div className="metrics-list">
          <div className="metric-row">
            <span>Model Version</span>
            <span className="metric-badge">v3.2 (Accuracy: 96.8%)</span>
          </div>
          <div className="metric-row">
            <span>Precision (Low FP Rate)</span>
            <span className="metric-value">94.2%</span>
          </div>
          <div className="metric-row">
            <span>Recall (Low FN Rate)</span>
            <span className="metric-value">91.7%</span>
          </div>
          <div className="metric-row">
            <span>F1 Score (Balanced)</span>
            <span className="metric-value">93.0%</span>
          </div>
          <div className="metric-row">
            <span>Last Model Retrain</span>
            <span className="metric-value">2 days ago</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Analytics
