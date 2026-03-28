/**
 * Audit Trail & Compliance Logging System
 * Enterprise-grade logging for banking compliance
 */

export interface AuditLog {
  id: string
  timestamp: string
  action: string
  userId: string
  applicantId: string
  details: Record<string, any>
  ipAddress?: string
  status: 'success' | 'failure'
  changes?: {
    field: string
    oldValue: any
    newValue: any
  }[]
}

export interface ComplianceCheckpoint {
  id: string
  timestamp: string
  checkType: 'KYC' | 'AML' | 'FRAUD' | 'DOCUMENT' | 'CREDIT' | 'RISK'
  applicantId: string
  result: 'passed' | 'failed' | 'review'
  evidence: string[]
  reviewer: string
}

class AuditTrail {
  private logs: AuditLog[] = []
  private complianceChecks: ComplianceCheckpoint[] = []

  /**
   * Log user action
   */
  logAction(
    action: string,
    applicantId: string,
    details: Record<string, any>,
    changes?: AuditLog['changes']
  ): AuditLog {
    const log: AuditLog = {
      id: `AUDIT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      action,
      userId: 'SYSTEM', // In production, use actual user ID from auth
      applicantId,
      details,
      ipAddress: 'localhost', // In production, get actual IP
      status: 'success',
      changes,
    }

    this.logs.push(log)
    console.log(`[AUDIT] ${action} - ${applicantId}`)
    return log
  }

  /**
   * Log compliance checkpoint
   */
  logComplianceCheck(
    checkType: ComplianceCheckpoint['checkType'],
    applicantId: string,
    result: 'passed' | 'failed' | 'review',
    evidence: string[]
  ): ComplianceCheckpoint {
    const checkpoint: ComplianceCheckpoint = {
      id: `COMPLIANCE-${Date.now()}`,
      timestamp: new Date().toISOString(),
      checkType,
      applicantId,
      result,
      evidence,
      reviewer: 'AUTOMATED',
    }

    this.complianceChecks.push(checkpoint)
    console.log(`[COMPLIANCE] ${checkType} check for ${applicantId}: ${result}`)
    return checkpoint
  }

  /**
   * Get all logs for applicant
   */
  getApplicantLogs(applicantId: string): AuditLog[] {
    return this.logs.filter(log => log.applicantId === applicantId)
  }

  /**
   * Get all compliance checks for applicant
   */
  getApplicantComplianceChecks(applicantId: string): ComplianceCheckpoint[] {
    return this.complianceChecks.filter(check => check.applicantId === applicantId)
  }

  /**
   * Export audit trail as JSON
   */
  exportAuditTrail(): string {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        totalLogs: this.logs.length,
        totalComplianceChecks: this.complianceChecks.length,
        auditLogs: this.logs,
        complianceChecks: this.complianceChecks,
      },
      null,
      2
    )
  }

  /**
   * Export audit trail for specific time period
   */
  exportAuditTrailByDate(startDate: Date, endDate: Date): string {
    const startTime = startDate.getTime()
    const endTime = endDate.getTime()

    const filteredLogs = this.logs.filter(log => {
      const logTime = new Date(log.timestamp).getTime()
      return logTime >= startTime && logTime <= endTime
    })

    const filteredChecks = this.complianceChecks.filter(check => {
      const checkTime = new Date(check.timestamp).getTime()
      return checkTime >= startTime && checkTime <= endTime
    })

    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        period: {
          from: startDate.toISOString(),
          to: endDate.toISOString(),
        },
        totalLogs: filteredLogs.length,
        totalComplianceChecks: filteredChecks.length,
        auditLogs: filteredLogs,
        complianceChecks: filteredChecks,
      },
      null,
      2
    )
  }

  /**
   * Get compliance report
   */
  getComplianceReport(): {
    totalChecks: number
    passed: number
    failed: number
    review: number
    passRate: string
    byType: Record<string, { total: number; passed: number; failed: number; review: number }[]>
  } {
    const report = {
      totalChecks: this.complianceChecks.length,
      passed: this.complianceChecks.filter(c => c.result === 'passed').length,
      failed: this.complianceChecks.filter(c => c.result === 'failed').length,
      review: this.complianceChecks.filter(c => c.result === 'review').length,
      passRate: (
        (this.complianceChecks.filter(c => c.result === 'passed').length /
          this.complianceChecks.length) *
        100
      ).toFixed(2),
      byType: {} as Record<
        string,
        { total: number; passed: number; failed: number; review: number }[]
      >,
    }

    // Group by check type
    const types: Set<ComplianceCheckpoint['checkType']> = new Set(
      this.complianceChecks.map(c => c.checkType)
    )
    types.forEach(type => {
      const typeChecks = this.complianceChecks.filter(c => c.checkType === type)
      report.byType[type] = [
        {
          total: typeChecks.length,
          passed: typeChecks.filter(c => c.result === 'passed').length,
          failed: typeChecks.filter(c => c.result === 'failed').length,
          review: typeChecks.filter(c => c.result === 'review').length,
        },
      ]
    })

    return report
  }

  /**
   * Get user activity summary
   */
  getUserActivitySummary(userId: string): {
    totalActions: number
    actionsByType: Record<string, number>
    latestAction: AuditLog | null
    lastActivityTime: string | null
  } {
    const userLogs = this.logs.filter(log => log.userId === userId)
    const actionsByType: Record<string, number> = {}

    userLogs.forEach(log => {
      actionsByType[log.action] = (actionsByType[log.action] || 0) + 1
    })

    return {
      totalActions: userLogs.length,
      actionsByType,
      latestAction: userLogs[userLogs.length - 1] || null,
      lastActivityTime:
        userLogs.length > 0 ? userLogs[userLogs.length - 1].timestamp : null,
    }
  }

  /**
   * Clear all logs (requires confirmation)
   */
  clearLogs(force: boolean = false): boolean {
    if (!force) {
      console.warn('Refusing to clear logs without force flag')
      return false
    }
    this.logs = []
    console.warn('All audit logs cleared')
    return true
  }

  /**
   * Get all logs
   */
  getAllLogs(): AuditLog[] {
    return [...this.logs]
  }

  /**
   * Get summary statistics
   */
  getSummaryStats(): {
    totalLogs: number
    totalComplianceChecks: number
    checkTypes: Record<string, number>
    successRate: string
  } {
    const checkTypes: Record<string, number> = {}
    this.complianceChecks.forEach(check => {
      checkTypes[check.checkType] = (checkTypes[check.checkType] || 0) + 1
    })

    return {
      totalLogs: this.logs.length,
      totalComplianceChecks: this.complianceChecks.length,
      checkTypes,
      successRate: (
        (this.complianceChecks.filter(c => c.result === 'passed').length /
          this.complianceChecks.length) *
        100
      ).toFixed(2),
    }
  }
}

// Export singleton instance
export const auditTrail = new AuditTrail()

/**
 * Log application submitted
 */
export const logApplicationSubmitted = (applicantId: string, applicantData: any) => {
  auditTrail.logAction('APPLICATION_SUBMITTED', applicantId, {
    applicantName: applicantData.applicantName,
    loanAmount: applicantData.loanAmount,
    sector: applicantData.sector,
  })
}

/**
 * Log analysis started
 */
export const logAnalysisStarted = (applicantId: string) => {
  auditTrail.logAction('ANALYSIS_STARTED', applicantId, {
    timestamp: new Date().toISOString(),
  })
}

/**
 * Log decision made
 */
export const logDecisionMade = (
  applicantId: string,
  decision: string,
  riskScore: number,
  recommendedAmount: number
) => {
  auditTrail.logAction('DECISION_MADE', applicantId, {
    decision,
    riskScore,
    recommendedAmount,
    timestamp: new Date().toISOString(),
  })
}

/**
 * Log compliance checks
 */
export const logComplianceChecks = (applicantId: string, checks: any[]) => {
  checks.forEach(check => {
    auditTrail.logComplianceCheck(
      check.type || 'RISK',
      applicantId,
      check.result || 'passed',
      check.evidence || []
    )
  })
}

/**
 * Generate compliance report HTML
 */
export const generateComplianceReportHTML = (): string => {
  const report = auditTrail.getComplianceReport()
  const stats = auditTrail.getSummaryStats()

  return `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
        .header { background: #0f172a; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .section { margin: 20px 0; padding: 15px; background: #f8fafc; border-left: 4px solid #10b981; border-radius: 6px; }
        table { width: 100%; border-collapse: collapse; margin: 10px 0; }
        th, td { padding: 10px; text-align: left; border-bottom: 1px solid #e2e8f1; }
        th { background: #f0fdf4; font-weight: bold; color: #065f46; }
        .metric { display: inline-block; margin-right: 20px; }
        .metric-value { font-size: 24px; font-weight: bold; color: #10b981; }
    </style>
</head>
<body>
    <div class="header">
        <h1>📋 Compliance & Audit Report</h1>
        <p>Generated: ${new Date().toLocaleString()}</p>
    </div>

    <div class="section">
        <h2>Summary Statistics</h2>
        <div class="metric">
            <span class="metric-value">${stats.totalLogs}</span>
            <p>Total Audit Logs</p>
        </div>
        <div class="metric">
            <span class="metric-value">${stats.totalComplianceChecks}</span>
            <p>Compliance Checks</p>
        </div>
        <div class="metric">
            <span class="metric-value">${report.passRate}%</span>
            <p>Compliance Pass Rate</p>
        </div>
    </div>

    <div class="section">
        <h2>Compliance Status</h2>
        <table>
            <tr>
                <th>Status</th>
                <th>Count</th>
                <th>Percentage</th>
            </tr>
            <tr>
                <td>✅ Passed</td>
                <td>${report.passed}</td>
                <td>${((report.passed / report.totalChecks) * 100).toFixed(1)}%</td>
            </tr>
            <tr>
                <td>⚠️ Review</td>
                <td>${report.review}</td>
                <td>${((report.review / report.totalChecks) * 100).toFixed(1)}%</td>
            </tr>
            <tr>
                <td>❌ Failed</td>
                <td>${report.failed}</td>
                <td>${((report.failed / report.totalChecks) * 100).toFixed(1)}%</td>
            </tr>
        </table>
    </div>

    <div class="section">
        <h2>Checks by Type</h2>
        <table>
            <tr>
                <th>Check Type</th>
                <th>Total</th>
                <th>Passed</th>
                <th>Failed</th>
                <th>Review</th>
            </tr>
            ${Object.entries(report.byType)
              .map(
                ([type, data]) => `
            <tr>
                <td>${type}</td>
                <td>${data[0].total}</td>
                <td>${data[0].passed}</td>
                <td>${data[0].failed}</td>
                <td>${data[0].review}</td>
            </tr>
            `
              )
              .join('')}
        </table>
    </div>

    <div class="section">
        <p><strong>✓ All logs maintained for compliance and audit purposes</strong></p>
        <p>Generated by CrediPilot Audit System | Confidential</p>
    </div>
</body>
</html>
  `
}
