/**
 * Professional PDF & Excel Report Generator for Banking Underwriting
 * Enterprise-grade document generation for hackathon
 */

export interface ReportData {
  applicantName: string
  applicantId: string
  companyName: string
  creditScore: number
  loanAmount: number
  loanTerm: number
  riskScore: number
  overallStatus: 'approved' | 'flagged' | 'rejected'
  interestRate: number
  recommendedAmount: number
  complianceScore: number
  fraudRisk: number
  sector: string
  annualIncome: number
  existingDebts: number
}

// Generate Professional PDF Content (HTML-based for printing)
export const generatePDFReportHTML = (reports: ReportData[], generatedDate: string): string => {
  const summaryStats = {
    total: reports.length,
    approved: reports.filter(r => r.overallStatus === 'approved').length,
    flagged: reports.filter(r => r.overallStatus === 'flagged').length,
    rejected: reports.filter(r => r.overallStatus === 'rejected').length,
    avgRisk: Math.round(reports.reduce((sum, r) => sum + r.riskScore, 0) / reports.length),
    totalLoanAmount: reports.reduce((sum, r) => sum + r.loanAmount, 0),
    avgApprovedRate: (reports.filter(r => r.overallStatus === 'approved').length / reports.length * 100).toFixed(1),
  }

  const tableRows = reports.map((report, idx) => `
    <tr style="${idx % 2 === 0 ? 'background-color: #f8fafc;' : 'background-color: #fff;'}">
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f1;">${idx + 1}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f1; font-weight: 600;">${report.applicantName}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f1;">${report.applicantId}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f1;">₹${(report.loanAmount / 100000).toFixed(1)}L</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f1;">${report.creditScore}</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f1;">
        <span style="padding: 6px 12px; border-radius: 6px; font-weight: 600; 
          ${report.overallStatus === 'approved' ? 'background-color: #d1fae5; color: #065f46;' : 
            report.overallStatus === 'flagged' ? 'background-color: #fef3c7; color: #92400e;' : 
            'background-color: #fee2e2; color: #7f1d1d;'}">
          ${report.overallStatus.toUpperCase()}
        </span>
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f1; text-align: center;">${report.riskScore}/100</td>
      <td style="padding: 12px; border-bottom: 1px solid #e2e8f1; text-align: center;">${report.interestRate.toFixed(2)}%</td>
    </tr>
  `).join('')

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Credit Underwriting Report - CrediPilot</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: #1e293b;
            background: white;
            padding: 20px;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
        }
        .header {
            border-bottom: 3px solid #0f172a;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .logo {
            font-size: 28px;
            font-weight: 700;
            color: #0f172a;
            margin-bottom: 10px;
        }
        .logo-green {
            color: #10b981;
        }
        .report-title {
            font-size: 20px;
            font-weight: 600;
            color: #0f172a;
            margin: 15px 0 10px 0;
        }
        .report-meta {
            font-size: 12px;
            color: #64748b;
            line-height: 1.6;
        }
        .summary-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
            margin-bottom: 30px;
            page-break-after: avoid;
        }
        .summary-card {
            background: linear-gradient(135deg, #f0fdf4 0%, #f0fdf4 100%);
            border: 2px solid #10b981;
            border-radius: 8px;
            padding: 20px;
            text-align: center;
        }
        .summary-card.flagged {
            background: linear-gradient(135deg, #fffbeb 0%, #fffbeb 100%);
            border-color: #f59e0b;
        }
        .summary-card.rejected {
            background: linear-gradient(135deg, #fef2f2 0%, #fef2f2 100%);
            border-color: #ef4444;
        }
        .summary-label {
            font-size: 12px;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
        }
        .summary-value {
            font-size: 28px;
            font-weight: 700;
            color: #10b981;
        }
        .summary-card.flagged .summary-value {
            color: #f59e0b;
        }
        .summary-card.rejected .summary-value {
            color: #ef4444;
        }
        .section-title {
            font-size: 16px;
            font-weight: 700;
            color: #0f172a;
            margin: 30px 0 15px 0;
            border-bottom: 2px solid #e2e8f1;
            padding-bottom: 10px;
            page-break-after: avoid;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            font-size: 12px;
        }
        th {
            background-color: #f0fdf4;
            border: 1px solid #10b981;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            color: #065f46;
        }
        td {
            padding: 12px;
            border-bottom: 1px solid #e2e8f1;
        }
        .approval-stats {
            background: #f8fafc;
            border: 1px solid #e2e8f1;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
            page-break-after: avoid;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
        }
        .stat-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #e2e8f1;
        }
        .stat-row:last-child {
            border-bottom: none;
        }
        .stat-label {
            font-weight: 500;
            color: #475569;
        }
        .stat-value {
            font-weight: 700;
            color: #0f172a;
            font-family: 'Monaco', monospace;
        }
        .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #e2e8f1;
            text-align: center;
            color: #64748b;
            font-size: 11px;
        }
        @media print {
            body {
                padding: 0;
            }
            .summary-grid {
                break-inside: avoid;
            }
            table {
                break-inside: avoid;
            }
            .section-title {
                page-break-after: avoid;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <div class="logo">CREDI<span class="logo-green">PILOT</span></div>
            <div class="report-title">📊 Batch Credit Underwriting Report</div>
            <div class="report-meta">
                <p><strong>Generated:</strong> ${generatedDate}</p>
                <p><strong>System:</strong> GenAI Credit Underwriting Platform v1.0</p>
                <p><strong>Purpose:</strong> Loan Application Analysis & Decision Documentation</p>
            </div>
        </div>

        <!-- Executive Summary -->
        <div class="section-title">📈 Executive Summary</div>
        <div class="summary-grid">
            <div class="summary-card">
                <div class="summary-label">Total Applications</div>
                <div class="summary-value">${summaryStats.total}</div>
            </div>
            <div class="summary-card">
                <div class="summary-label">✅ Approved</div>
                <div class="summary-value">${summaryStats.approved}</div>
            </div>
            <div class="summary-card flagged">
                <div class="summary-label">⚠️ Flagged</div>
                <div class="summary-value">${summaryStats.flagged}</div>
            </div>
            <div class="summary-card rejected">
                <div class="summary-label">❌ Rejected</div>
                <div class="summary-value">${summaryStats.rejected}</div>
            </div>
        </div>

        <!-- Key Metrics -->
        <div class="approval-stats">
            <div class="stats-grid">
                <div class="stat-row">
                    <span class="stat-label">Approval Rate</span>
                    <span class="stat-value">${summaryStats.avgApprovedRate}%</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Average Risk Score</span>
                    <span class="stat-value">${summaryStats.avgRisk}/100</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Total Loan Portfolio</span>
                    <span class="stat-value">₹${(summaryStats.totalLoanAmount / 10000000).toFixed(1)}Cr</span>
                </div>
            </div>
        </div>

        <!-- Detailed Results Table -->
        <div class="section-title">📋 Detailed Analysis Results</div>
        <table>
            <thead>
                <tr>
                    <th>#</th>
                    <th>Applicant Name</th>
                    <th>ID</th>
                    <th>Loan Amount</th>
                    <th>Credit Score</th>
                    <th>Decision</th>
                    <th>Risk Score</th>
                    <th>Interest Rate</th>
                </tr>
            </thead>
            <tbody>
                ${tableRows}
            </tbody>
        </table>

        <!-- Risk Distribution Analysis -->
        <div class="section-title">⚡ Risk Profile Analysis</div>
        <div class="approval-stats">
            <div class="stats-grid">
                <div class="stat-row">
                    <span class="stat-label">Very Low Risk (Score &lt; 25)</span>
                    <span class="stat-value">${reports.filter(r => r.riskScore < 25).length} apps</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Low Risk (25-40)</span>
                    <span class="stat-value">${reports.filter(r => r.riskScore >= 25 && r.riskScore <= 40).length} apps</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Medium Risk (40-60)</span>
                    <span class="stat-value">${reports.filter(r => r.riskScore > 40 && r.riskScore < 60).length} apps</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">High Risk (60-75)</span>
                    <span class="stat-value">${reports.filter(r => r.riskScore >= 60 && r.riskScore <= 75).length} apps</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">Very High Risk (Score &gt; 75)</span>
                    <span class="stat-value">${reports.filter(r => r.riskScore > 75).length} apps</span>
                </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p>✓ This report is auto-generated by CrediPilot AI Underwriting System</p>
            <p>├─ Confidential - Banking Regulation & Compliance</p>
            <p>└─ For authorized bank personnel only</p>
        </div>
    </div>
</body>
</html>
  `
}

// Download PDF (Print-to-PDF)
export const downloadPDFReport = (reports: ReportData[], filename: string = 'credipilot-report.html') => {
  const generatedDate = new Date().toLocaleString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  const htmlContent = generatePDFReportHTML(reports, generatedDate)
  const element = document.createElement('a')
  const file = new Blob([htmlContent], { type: 'text/html' })
  element.href = URL.createObjectURL(file)
  element.download = filename
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
  URL.revokeObjectURL(element.href)
}

// Generate Excel CSV Export
export const generateExcelCSV = (reports: ReportData[]): string => {
  const headers = [
    'Applicant ID',
    'Applicant Name',
    'Company Name',
    'Sector',
    'Loan Amount (₹)',
    'Loan Term (months)',
    'Credit Score',
    'Annual Income (₹)',
    'Existing Debts (₹)',
    'Risk Score',
    'Overall Status',
    'Interest Rate (%)',
    'Recommended Amount (₹)',
    'Compliance Score',
    'Fraud Risk Score',
  ]

  const rows = reports.map(report => [
    report.applicantId,
    report.applicantName,
    report.companyName,
    report.sector,
    report.loanAmount,
    report.loanTerm,
    report.creditScore,
    report.annualIncome,
    report.existingDebts,
    report.riskScore,
    report.overallStatus.toUpperCase(),
    report.interestRate.toFixed(2),
    Math.round(report.recommendedAmount),
    report.complianceScore,
    report.fraudRisk,
  ])

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n')

  return csvContent
}

// Download Excel CSV
export const downloadExcelCSV = (reports: ReportData[], filename: string = 'credipilot-results.csv') => {
  const csvContent = generateExcelCSV(reports)
  const element = document.createElement('a')
  const file = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  element.href = URL.createObjectURL(file)
  element.download = filename
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
  URL.revokeObjectURL(element.href)
}

// Generate Decision Letter (Individual)
export const generateDecisionLetter = (report: ReportData): string => {
  const decisionContent = report.overallStatus === 'approved'
    ? `We are pleased to inform you that your loan application has been APPROVED for an amount of ₹${(report.recommendedAmount / 100000).toFixed(1)} Lakhs at an interest rate of ${report.interestRate.toFixed(2)}% per annum.`
    : report.overallStatus === 'flagged'
    ? `Your loan application requires further review. Our team will contact you within 2-3 business days with additional requirements or approval status.`
    : `We regret to inform you that your application has been declined based on our risk assessment. Please contact our support team if you wish to discuss further.`

  return `
LETTER OF DECISION
Generated: ${new Date().toLocaleDateString('en-IN')}

Dear ${report.applicantName},

APPLICATION REFERENCE: ${report.applicantId}

Re: Loan Application Status Update

${decisionContent}

Loan Details:
├─ Requested Amount: ₹${(report.loanAmount / 100000).toFixed(1)} Lakhs
├─ Recommended Amount: ₹${(report.recommendedAmount / 100000).toFixed(1)} Lakhs
├─ Loan Term: ${report.loanTerm} months
├─ Interest Rate: ${report.interestRate.toFixed(2)}%
├─ Monthly EMI: ₹${calculateEMI(report.recommendedAmount, report.interestRate / 100 / 12, report.loanTerm).toLocaleString('en-IN')}
└─ Risk Assessment: ${report.riskScore}/100

For more information, please visit our platform or contact our support team.

Best regards,
CrediPilot AI Underwriting System
Banking Division
  `
}

// Calculate EMI
const calculateEMI = (principal: number, monthlyRate: number, months: number): number => {
  if (monthlyRate === 0) return principal / months
  return (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1)
}

// Export all reports as JSON
export const exportReportsJSON = (reports: ReportData[]): string => {
  return JSON.stringify({
    metadata: {
      generatedAt: new Date().toISOString(),
      totalRecords: reports.length,
      platform: 'CrediPilot v1.0',
      exportFormat: 'JSON',
    },
    reports,
    summary: {
      totalApplications: reports.length,
      approved: reports.filter(r => r.overallStatus === 'approved').length,
      flagged: reports.filter(r => r.overallStatus === 'flagged').length,
      rejected: reports.filter(r => r.overallStatus === 'rejected').length,
      averageRiskScore: Math.round(reports.reduce((sum, r) => sum + r.riskScore, 0) / reports.length),
      totalLoanPortfolio: reports.reduce((sum, r) => sum + r.loanAmount, 0),
    },
  }, null, 2)
}
