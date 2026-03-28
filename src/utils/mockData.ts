// Mock data generator with realistic datasets
import { ApplicantResult } from '../types'

export const SECTORS = [
  'Technology',
  'Retail',
  'Manufacturing',
  'Healthcare',
  'Finance',
  'Real Estate',
  'Agriculture',
  'Education',
  'Energy',
  'Transportation',
  'Hospitality',
  'Logistics',
]

export const FIRST_NAMES = [
  'Rajesh', 'Priya', 'Amit', 'Neha', 'Vikram', 'Ananya', 'Arjun', 'Divya', 'Karan', 'Sneha',
  'Rohan', 'Meera', 'Nikhil', 'Pooja', 'Aditya', 'Anjali', 'Varun', 'Ritu', 'Sanjay', 'Deepika',
]

export const LAST_NAMES = [
  'Sharma', 'Gupta', 'Singh', 'Patel', 'Kumar', 'Verma', 'Rao', 'Krishnan', 'Nair', 'Menon',
  'Reddy', 'Iyer', 'Bhat', 'Srivastava', 'Kapoor', 'Malhotra', 'Bansal', 'Chopra', 'Desai', 'Joshi',
]

export const COMPANY_NAMES = [
  'TechFlow Solutions', 'Green Valley Retail', 'Prime Manufacturing', 'HealthPlus Clinics',
  'Digital Ventures Ltd', 'Urban Realty Group', 'Agri Innovation Co', 'EduSmart Academy',
  'Renewable Energy Systems', 'Cargo Express Logistics', 'Vista Hotels Chain', 'Supply Chain Pro',
  'CloudNine Technologies', 'Smart Retail Solutions', 'Industrial Dynamics', 'MediCare Services',
  'FinServe Digital', 'BuildRight Properties', 'FarmTech Industries', 'Online Learning Hub',
]

export const DECLINE_REASONS = [
  'Credit score below threshold',
  'High debt-to-income ratio',
  'Insufficient business history',
  'Document verification failed',
  'Fraud indicators detected',
  'Sector risk assessment failed',
  'Collateral valuation issues',
  'Previous default history',
  'Incomplete documentation',
  'Regulatory compliance issues',
]

interface GenerateDatasetOptions {
  count?: number
  seed?: number
  includeHighRisk?: boolean
  sectorFilter?: string
}

export const generateMockDataset = (options: GenerateDatasetOptions = {}): ApplicantResult[] => {
  const {
    count = 25,
    seed = Date.now(),
    includeHighRisk = true,
    sectorFilter,
  } = options

  const results: ApplicantResult[] = []
  const statuses: Array<'approved' | 'flagged' | 'rejected'> = ['approved', 'flagged', 'rejected']

  for (let i = 0; i < count; i++) {
    // Seeded random for reproducibility
    const pseudoRandom = Math.sin(seed + i) * 10000
    const random = (pseudoRandom - Math.floor(pseudoRandom)) * 100

    const firstName = FIRST_NAMES[Math.floor(random) % FIRST_NAMES.length]
    const lastName = LAST_NAMES[Math.floor(random * 2) % LAST_NAMES.length]
    const sector = sectorFilter || SECTORS[Math.floor(random * 3) % SECTORS.length]
    const companyName = COMPANY_NAMES[Math.floor(random * 4) % COMPANY_NAMES.length]

    // Status distribution: 60% approved, 25% flagged, 15% rejected
    let statusRoll = Math.floor(random * 10)
    let status: 'approved' | 'flagged' | 'rejected'
    if (statusRoll < 6) status = 'approved'
    else if (statusRoll < 8.5) status = 'flagged'
    else status = 'rejected'

    // Risk score distribution (inverse with status)
    let riskScore: number
    if (status === 'approved') {
      riskScore = Math.floor(Math.random() * 35) + 10 // 10-45
    } else if (status === 'flagged') {
      riskScore = Math.floor(Math.random() * 30) + 45 // 45-75
    } else {
      riskScore = Math.floor(Math.random() * 25) + 75 // 75-100
    }

    const recommendedAmount = Math.floor(Math.random() * 90 + 10) * 100000 // ₹10L to ₹1Cr
    const creditScore = Math.floor(Math.random() * 400) + 300 // 300-700

    results.push({
      id: `APP-${Date.now()}-${i}`,
      applicantName: `${firstName} ${lastName}`,
      applicantId: `APL${String(i + 1000).slice(-4)}`,
      companyName,
      sector,
      riskScore,
      overallStatus: status,
      complianceScore: Math.max(20, Math.floor(Math.random() * 40) + 60 - riskScore / 2),
      fraudRisk: Math.floor(Math.random() * 30) + (status === 'rejected' ? 20 : 0),
      verificationStatus: status === 'approved' ? 'verified' : status === 'flagged' ? 'discrepancy' : 'failed',
      recommendedAmount,
      interestRate: (Math.floor(Math.random() * 1000) + 700 + riskScore * 20) / 10000, // 7-19% based on risk
      analysisTime: `${Math.floor(Math.random() * 60) + 30}s`,
      creditScore,
      loanAmount: recommendedAmount * 0.8,
      loanTerm: [12, 24, 36, 48, 60][Math.floor(Math.random() * 5)],
      declineReason: status === 'rejected' ? DECLINE_REASONS[Math.floor(Math.random() * DECLINE_REASONS.length)] : null,
      approvalNotes: status === 'approved' ? 'Strong financials, low risk profile' : null,
      documentStatus: ['pending', 'verified', 'failed'][Math.floor(Math.random() * 3)],
      uploadDate: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24).toISOString(),
    })
  }

  return results
}

// Storage management
const STORAGE_KEY = 'credipilot_batch_datasets'
const MAX_DATASETS = 10

export const saveBatchDataset = (name: string, results: ApplicantResult[]) => {
  try {
    const datasets = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    const dataset = {
      name,
      timestamp: new Date().toISOString(),
      count: results.length,
      approvedCount: results.filter(r => r.overallStatus === 'approved').length,
      flaggedCount: results.filter(r => r.overallStatus === 'flagged').length,
      rejectedCount: results.filter(r => r.overallStatus === 'rejected').length,
      averageRisk: Math.floor(results.reduce((sum, r) => sum + r.riskScore, 0) / results.length),
      totalRecommended: results.reduce((sum, r) => sum + r.recommendedAmount, 0),
      data: results,
    }

    datasets.unshift(dataset)
    if (datasets.length > MAX_DATASETS) {
      datasets.pop()
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(datasets))
    return dataset
  } catch (error) {
    console.error('Failed to save dataset:', error)
    return null
  }
}

export const loadBatchDatasets = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch (error) {
    console.error('Failed to load datasets:', error)
    return []
  }
}

export const deleteBatchDataset = (timestamp: string) => {
  try {
    const datasets = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    const filtered = datasets.filter((d: any) => d.timestamp !== timestamp)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    return true
  } catch (error) {
    console.error('Failed to delete dataset:', error)
    return false
  }
}

export const getSampleDatasets = () => {
  return [
    { name: 'Tech Sector Batch (25 Apps)', sector: 'Technology', count: 25 },
    { name: 'Retail Expansion Portfolio (40 Apps)', sector: 'Retail', count: 40 },
    { name: 'Mixed Portfolio (60 Apps)', sector: null, count: 60 },
    { name: 'Manufacturing Cluster (35 Apps)', sector: 'Manufacturing', count: 35 },
  ]
}
