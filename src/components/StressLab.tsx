import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import '../styles/StressLab.css'

interface ApplicantResult {
  id: string
  applicantName: string
  applicantId: string
  sector?: string
  riskScore: number
  overallStatus: 'approved' | 'flagged' | 'rejected'
  recommendedAmount: number
  interestRate: number
}

interface StressLabProps {
  results: ApplicantResult[]
  isLoading: boolean
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

const idFactor = (id: string): number => {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 997
  }
  return (hash % 17) / 100
}

const getStatus = (risk: number): 'approved' | 'flagged' | 'rejected' => {
  if (risk < 35) return 'approved'
  if (risk < 65) return 'flagged'
  return 'rejected'
}

const StressLab: React.FC<StressLabProps> = ({ results, isLoading }) => {
  const [gdpShock, setGdpShock] = useState(-2)
  const [interestShock, setInterestShock] = useState(2)
  const [defaultMultiplier, setDefaultMultiplier] = useState(1.4)
  const [unemployment, setUnemployment] = useState(8)

  const scenario = useMemo(() => {
    const stressed = results.map(item => {
      const sectorPenalty =
        item.sector === 'Retail' ? 4 : item.sector === 'Manufacturing' ? 3 : item.sector === 'Hospitality' ? 6 : 2

      const concentrationFactor = clamp(item.recommendedAmount / 15000000, 0.25, 2.2)
      const rateSensitivity = clamp((item.interestRate - 8) / 10, 0.2, 1.4)
      const baselineSensitivity = clamp(item.riskScore / 100, 0.25, 1.2)
      const applicantVariance = idFactor(item.applicantId)

      const macroImpact =
        Math.abs(gdpShock) * 1.4 * baselineSensitivity +
        interestShock * 2.1 * rateSensitivity +
        (defaultMultiplier - 1) * 14 * concentrationFactor +
        Math.max(0, unemployment - 6) * 1.1 * (0.8 + baselineSensitivity)

      const microAdjustment = sectorPenalty + applicantVariance * 10
      const totalUplift = macroImpact + microAdjustment

      const stressRisk = clamp(
        item.riskScore + totalUplift,
        5,
        98
      )

      const stressedStatus = getStatus(stressRisk)
      const defaultProb = clamp((stressRisk / 100) * 0.55, 0.02, 0.82)
      const expectedLoss = item.recommendedAmount * defaultProb * 0.42
      const riskDelta = Math.round(stressRisk) - item.riskScore
      const lossRate = item.recommendedAmount > 0 ? (expectedLoss / item.recommendedAmount) * 100 : 0

      return {
        ...item,
        stressedRisk: Math.round(stressRisk),
        stressedStatus,
        defaultProb,
        expectedLoss,
        riskDelta,
        lossRate,
      }
    })

    const totalExposure = stressed.reduce((sum, x) => sum + x.recommendedAmount, 0)
    const stressedExpectedLoss = stressed.reduce((sum, x) => sum + x.expectedLoss, 0)
    const avgRisk = stressed.length
      ? stressed.reduce((sum, x) => sum + x.stressedRisk, 0) / stressed.length
      : 0

    const stressedApproved = stressed.filter(x => x.stressedStatus === 'approved').length
    const stressedFlagged = stressed.filter(x => x.stressedStatus === 'flagged').length
    const stressedRejected = stressed.filter(x => x.stressedStatus === 'rejected').length

    const var95 = stressedExpectedLoss * 1.35
    const capitalBuffer = var95 * 1.2

    const topImpacts = [...stressed]
      .sort((a, b) => b.expectedLoss - a.expectedLoss)
      .slice(0, 6)

    return {
      stressed,
      totalExposure,
      stressedExpectedLoss,
      avgRisk,
      stressedApproved,
      stressedFlagged,
      stressedRejected,
      var95,
      capitalBuffer,
      topImpacts,
    }
  }, [results, gdpShock, interestShock, defaultMultiplier, unemployment])

  if (isLoading) {
    return <div className="stress-empty">Running scenario preparation...</div>
  }

  if (!results.length) {
    return (
      <div className="stress-empty">
        Upload and analyze applications first to unlock stress testing.
      </div>
    )
  }

  return (
    <motion.div
      className="stress-lab"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="stress-header">
        <h3>Stress Testing & Scenario Lab</h3>
        <p>Simulate macro shocks and evaluate portfolio resilience before approvals.</p>
      </div>

      <div className="stress-layout">
        <div className="stress-controls">
          <div className="control-card">
            <label>GDP Shock ({gdpShock}%)</label>
            <input type="range" min={-12} max={5} value={gdpShock} onChange={e => setGdpShock(Number(e.target.value))} />
          </div>

          <div className="control-card">
            <label>Policy Rate Shock (+{interestShock}%)</label>
            <input type="range" min={0} max={8} step={0.5} value={interestShock} onChange={e => setInterestShock(Number(e.target.value))} />
          </div>

          <div className="control-card">
            <label>Default Multiplier ({defaultMultiplier.toFixed(1)}x)</label>
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={defaultMultiplier}
              onChange={e => setDefaultMultiplier(Number(e.target.value))}
            />
          </div>

          <div className="control-card">
            <label>Unemployment ({unemployment}%)</label>
            <input type="range" min={3} max={18} value={unemployment} onChange={e => setUnemployment(Number(e.target.value))} />
          </div>
        </div>

        <div className="stress-metrics">
          <div className="metric-card">
            <span>Stressed Avg Risk</span>
            <strong>{scenario.avgRisk.toFixed(1)}</strong>
          </div>
          <div className="metric-card">
            <span>Expected Loss</span>
            <strong>Rs {(scenario.stressedExpectedLoss / 10000000).toFixed(2)}Cr</strong>
          </div>
          <div className="metric-card">
            <span>VaR 95%</span>
            <strong>Rs {(scenario.var95 / 10000000).toFixed(2)}Cr</strong>
          </div>
          <div className="metric-card">
            <span>Capital Buffer</span>
            <strong>Rs {(scenario.capitalBuffer / 10000000).toFixed(2)}Cr</strong>
          </div>
        </div>
      </div>

      <div className="stress-status-row">
        <div className="status-chip approved">Approved: {scenario.stressedApproved}</div>
        <div className="status-chip flagged">Flagged: {scenario.stressedFlagged}</div>
        <div className="status-chip rejected">Rejected: {scenario.stressedRejected}</div>
      </div>

      <div className="impact-panel">
        <h4>Top Loss Contributors Under Current Scenario</h4>
        <table>
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Sector</th>
              <th>Base Risk</th>
              <th>Stressed Risk</th>
              <th>Delta</th>
              <th>Stressed Status</th>
              <th>Loss Rate</th>
              <th>Expected Loss</th>
            </tr>
          </thead>
          <tbody>
            {scenario.topImpacts.map(item => (
              <tr key={item.id}>
                <td>{item.applicantName}</td>
                <td>{item.sector || 'Other'}</td>
                <td>{item.riskScore}</td>
                <td>{item.stressedRisk}</td>
                <td>{item.riskDelta > 0 ? `+${item.riskDelta}` : item.riskDelta}</td>
                <td>
                  <span className={`status-chip mini ${item.stressedStatus}`}>{item.stressedStatus.toUpperCase()}</span>
                </td>
                <td>{item.lossRate.toFixed(1)}%</td>
                <td>Rs {(item.expectedLoss / 100000).toFixed(1)}L</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

export default StressLab
