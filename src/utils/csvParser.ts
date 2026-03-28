// CSV/Excel processing utilities for banking data
import { ApplicantResult } from '../types'

export interface BankingApplicantData {
  applicantName: string
  applicantId: string
  email?: string
  phone?: string
  companyName?: string
  sector?: string
  creditScore?: number
  loanAmount: number
  loanTerm?: number
  purpose?: string
  annualIncome?: number
  existingDebts?: number
  businessAge?: number
  documentStatus?: 'verified' | 'pending' | 'failed'
  remarks?: string
}

export const CSV_TEMPLATE = `Applicant Name,Applicant ID,Email,Phone,Company Name,Sector,Credit Score,Loan Amount,Loan Term (months),Purpose,Annual Income,Existing Debts,Business Age (years),Remarks
Rajesh Sharma,APP001,rajesh@email.com,+91-9876543210,TechFlow Solutions,Technology,650,5000000,24,Business Expansion,2500000,500000,5,Strong financials
Priya Gupta,APP002,priya@email.com,+91-8765432109,Green Valley Retail,Retail,580,3000000,36,Working Capital,1500000,300000,3,New business
Amit Singh,APP003,amit@email.com,+91-7654321098,Prime Manufacturing,Manufacturing,700,8000000,60,Equipment Purchase,4000000,1000000,8,Excellent credit history
Neha Patel,APP004,neha@email.com,+91-6543210987,HealthPlus Clinics,Healthcare,620,2500000,24,Clinic Expansion,1200000,200000,2,Good cash flow`

// Parse CSV data
export const parseCSVData = (csvText: string): BankingApplicantData[] => {
  const lines = csvText.trim().split('\n')
  if (lines.length < 2) throw new Error('CSV file must contain header and at least one data row')

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase())
  const requiredFields = ['applicant name', 'applicant id', 'loan amount']
  
  const missingFields = requiredFields.filter(field => !headers.includes(field))
  if (missingFields.length > 0) {
    throw new Error(`Missing required fields: ${missingFields.join(', ')}`)
  }

  const data: BankingApplicantData[] = []

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue

    const values = lines[i].split(',').map(v => v.trim())
    const row: Record<string, string> = {}

    headers.forEach((header, idx) => {
      row[header] = values[idx] || ''
    })

    try {
      const applicant: BankingApplicantData = {
        applicantName: row['applicant name'],
        applicantId: row['applicant id'],
        email: row['email'],
        phone: row['phone'],
        companyName: row['company name'],
        sector: row['sector'],
        creditScore: row['credit score'] ? parseInt(row['credit score']) : undefined,
        loanAmount: parseFloat(row['loan amount']),
        loanTerm: row['loan term (months)'] ? parseInt(row['loan term (months)']) : undefined,
        purpose: row['purpose'],
        annualIncome: row['annual income'] ? parseFloat(row['annual income']) : undefined,
        existingDebts: row['existing debts'] ? parseFloat(row['existing debts']) : undefined,
        businessAge: row['business age (years)'] ? parseInt(row['business age (years)']) : undefined,
        documentStatus: row['document status'] as 'verified' | 'pending' | 'failed' || 'pending',
        remarks: row['remarks'],
      }

      data.push(applicant)
    } catch (error) {
      console.error(`Error parsing row ${i}:`, error)
      throw new Error(`Error parsing row ${i}: ${(error as Error).message}`)
    }
  }

  return data
}

// Convert banking data to analysis results
export const convertToAnalysisResults = (applicants: BankingApplicantData[]): ApplicantResult[] => {
  return applicants.map((applicant, idx) => {
    // Calculate risk score based on banking factors
    let riskScore = 50 // Base score

    // Credit score impact (lower score = higher risk)
    if (applicant.creditScore) {
      if (applicant.creditScore < 350) riskScore += 40
      else if (applicant.creditScore < 450) riskScore += 30
      else if (applicant.creditScore < 550) riskScore += 20
      else if (applicant.creditScore < 650) riskScore += 10
      else if (applicant.creditScore >= 700) riskScore -= 15
    }

    // Debt-to-income ratio
    if (applicant.annualIncome && applicant.existingDebts) {
      const debtRatio = applicant.existingDebts / applicant.annualIncome
      if (debtRatio > 0.7) riskScore += 25
      else if (debtRatio > 0.5) riskScore += 15
      else if (debtRatio > 0.3) riskScore += 5
    }

    // Business age
    if (applicant.businessAge) {
      if (applicant.businessAge < 1) riskScore += 20
      else if (applicant.businessAge < 2) riskScore += 10
      else if (applicant.businessAge >= 5) riskScore -= 10
    }

    // Loan-to-value impact
    if (applicant.annualIncome) {
      const loanToIncome = applicant.loanAmount / (applicant.annualIncome * 2) // 2-year coverage estimate
      if (loanToIncome > 1.5) riskScore += 20
      else if (loanToIncome > 1) riskScore += 10
      else if (loanToIncome < 0.5) riskScore -= 10
    }

    // Clamp risk score
    riskScore = Math.max(5, Math.min(95, riskScore))

    // Determine status based on risk score
    let overallStatus: 'approved' | 'flagged' | 'rejected'
    if (riskScore < 35) overallStatus = 'approved'
    else if (riskScore < 65) overallStatus = 'flagged'
    else overallStatus = 'rejected'

    // Calculate other metrics
    const complianceScore = Math.max(40, 100 - riskScore * 0.8)
    const fraudRisk = Math.max(5, riskScore * 0.4)
    const interestRate = calculateInterestRate(riskScore, applicant.loanTerm || 24)

    return {
      id: `APP-${Date.now()}-${idx}`,
      applicantName: applicant.applicantName,
      applicantId: applicant.applicantId,
      companyName: applicant.companyName || 'N/A',
      sector: applicant.sector || 'Other',
      riskScore: Math.round(riskScore),
      overallStatus,
      complianceScore: Math.round(complianceScore),
      fraudRisk: Math.round(fraudRisk),
      verificationStatus: applicant.documentStatus === 'verified' ? 'verified' : applicant.documentStatus === 'failed' ? 'failed' : 'discrepancy',
      recommendedAmount: applicant.loanAmount * (100 - riskScore / 2) / 100,
      interestRate,
      analysisTime: `${Math.floor(Math.random() * 30) + 20}s`,
      creditScore: applicant.creditScore,
      loanAmount: applicant.loanAmount,
      loanTerm: applicant.loanTerm,
      declineReason: overallStatus === 'rejected' ? generateDeclineReason(riskScore, applicant) : null,
      approvalNotes: overallStatus === 'approved' ? 'Meets all approval criteria' : null,
      documentStatus: applicant.documentStatus,
      uploadDate: new Date().toISOString(),
    }
  })
}

// Calculate interest rate based on risk
const calculateInterestRate = (riskScore: number, loanTerm: number): number => {
  let baseRate = 8 // 8% base rate
  const riskPremium = (riskScore / 100) * 12 // Up to 12% additional based on risk

  // Adjust for loan term
  if (loanTerm >= 60) baseRate -= 0.5 // Slightly lower for longer-term
  if (loanTerm <= 12) baseRate += 1 // Higher for short-term

  const totalRate = baseRate + riskPremium
  return parseFloat((totalRate / 100).toFixed(4))
}

// Generate decline reason
const generateDeclineReason = (riskScore: number, applicant: BankingApplicantData): string => {
  if (riskScore > 80) return 'Risk score exceeds threshold'
  if (applicant.creditScore && applicant.creditScore < 400) return 'Credit score below acceptable threshold'
  if (applicant.annualIncome && applicant.existingDebts && applicant.existingDebts / applicant.annualIncome > 0.7) {
    return 'Debt-to-income ratio too high'
  }
  if (applicant.businessAge && applicant.businessAge < 1) return 'Insufficient business history'
  if (applicant.documentStatus === 'failed') return 'Document verification failed'
  return 'Application does not meet approval criteria'
}

// Download CSV template
export const downloadCSVTemplate = () => {
  const element = document.createElement('a')
  const file = new Blob([CSV_TEMPLATE], { type: 'text/csv' })
  element.href = URL.createObjectURL(file)
  element.download = 'credipilot-applicants-template.csv'
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
  URL.revokeObjectURL(element.href)
}

// Convert Excel file to CSV text (requires xlsx library)
export const parseExcelFile = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = e.target?.result
        // Simple CSV detection - if it's already text, try to parse as CSV
        if (typeof data === 'string') {
          resolve(data)
        } else {
          reject(new Error('Excel parsing requires xlsx library installation'))
        }
      } catch (error) {
        reject(error)
      }
    }
    reader.readAsText(file)
  })
}

// Validate banking data
export const validateBankingData = (applicants: BankingApplicantData[]): { valid: boolean; errors: string[] } => {
  const errors: string[] = []

  applicants.forEach((applicant, idx) => {
    if (!applicant.applicantName) errors.push(`Row ${idx + 2}: Applicant name is required`)
    if (!applicant.applicantId) errors.push(`Row ${idx + 2}: Applicant ID is required`)
    if (!applicant.loanAmount || applicant.loanAmount <= 0) errors.push(`Row ${idx + 2}: Valid loan amount is required`)
    if (applicant.creditScore && (applicant.creditScore < 300 || applicant.creditScore > 900)) {
      errors.push(`Row ${idx + 2}: Credit score should be between 300-900`)
    }
    if (applicant.annualIncome && applicant.annualIncome <= 0) {
      errors.push(`Row ${idx + 2}: Annual income must be positive`)
    }
  })

  return {
    valid: errors.length === 0,
    errors,
  }
}
