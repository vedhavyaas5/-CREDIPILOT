import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  parseCSVData,
  convertToAnalysisResults,
  validateBankingData,
  downloadCSVTemplate,
  BankingApplicantData,
} from '../utils/csvParser'
import '../styles/DataUpload.css'

interface DataUploadProps {
  onDataUpload: (data: any[]) => void
}

const DataUpload: React.FC<DataUploadProps> = ({ onDataUpload }) => {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [fileData, setFileData] = useState<BankingApplicantData[] | null>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      processFile(files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0])
    }
  }

  const handleBrowseClick = () => {
    if (!isProcessing && fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const processFile = (file: File) => {
    // Validate file type
    if (!file.name.endsWith('.csv') && !file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setErrors(['Only CSV and Excel files (.csv, .xlsx, .xls) are supported'])
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors(['File size exceeds 5MB limit'])
      return
    }

    setUploadedFile(file)
    setErrors([])
    setIsProcessing(true)

    // Read file as text
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const csvText = e.target?.result as string
        const data = parseCSVData(csvText)

        // Validate data
        const validation = validateBankingData(data)
        if (!validation.valid) {
          setErrors(validation.errors)
          setIsProcessing(false)
          return
        }

        setFileData(data)
        setPreviewMode(true)
        setErrors([])
      } catch (error) {
        setErrors([`Failed to parse file: ${(error as Error).message}`])
      } finally {
        setIsProcessing(false)
      }
    }

    reader.onerror = () => {
      setErrors(['Failed to read file'])
      setIsProcessing(false)
    }

    reader.readAsText(file)
  }

  const handleAnalyzeData = () => {
    if (!fileData) return

    setIsProcessing(true)

    // Convert to analysis results
    const results = convertToAnalysisResults(fileData)

    // Simulate analysis delay
    setTimeout(() => {
      onDataUpload(results)
      setIsProcessing(false)
      setPreviewMode(false)
      setUploadedFile(null)
      setFileData(null)
    }, 2000)
  }

  const handleReset = () => {
    setUploadedFile(null)
    setFileData(null)
    setErrors([])
    setPreviewMode(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <motion.div
      className="data-upload-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {!previewMode ? (
        <>
          {/* Upload Instructions */}
          <div className="upload-section">
            <h3 className="upload-title">📤 UPLOAD APPLICANT DATA</h3>

            {/* Info Box */}
            <div className="info-box">
              <span className="info-icon">ℹ️</span>
              <div className="info-content">
                <p className="info-title">Supported Formats</p>
                <p className="info-text">CSV (.csv) or Excel (.xlsx, .xls) files with applicant loan data</p>
              </div>
            </div>

            {/* Drag & Drop Area */}
            <motion.div
              className={`drag-drop-area ${dragActive ? 'active' : ''} ${uploadedFile ? 'has-file' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={handleBrowseClick}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleBrowseClick()
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="Upload applicant CSV or Excel file"
              whileHover={{ borderColor: 'rgba(16, 185, 129, 0.6)' }}
            >
              <div className="drag-drop-content">
                {uploadedFile ? (
                  <>
                    <span className="drag-icon">✅</span>
                    <h4>File Ready</h4>
                    <p>{uploadedFile.name}</p>
                    <p className="file-size">{(uploadedFile.size / 1024).toFixed(2)} KB</p>
                  </>
                ) : (
                  <>
                    <span className="drag-icon">📁</span>
                    <h4>Drag & Drop Your File</h4>
                    <p>or click to browse</p>
                    <p className="file-types">CSV, XLSX, or XLS format</p>
                  </>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileInput}
                  accept=".csv,.xlsx,.xls"
                  className="file-input"
                />
              </div>
            </motion.div>

            {/* Error Messages */}
            <AnimatePresence>
              {errors.length > 0 && (
                <motion.div
                  className="error-box"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <span className="error-icon">❌</span>
                  <div className="error-content">
                    {errors.map((error, idx) => (
                      <p key={idx} className="error-item">
                        {error}
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons */}
            <div className="upload-actions">
              <motion.button
                className="btn-upload-template"
                onClick={downloadCSVTemplate}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>📋</span> Download CSV Template
              </motion.button>
              {uploadedFile && (
                <motion.button
                  className="btn-reset"
                  onClick={handleReset}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>🔄</span> Choose Different File
                </motion.button>
              )}
            </div>

            {/* Processing Indicator */}
            {isProcessing && (
              <div className="processing-indicator">
                <div className="spinner" />
                <span>Processing file...</span>
              </div>
            )}
          </div>

          {/* File Format Guide */}
          <div className="upload-section">
            <h3 className="upload-title">📋 REQUIRED COLUMNS</h3>
            <div className="format-guide">
              <div className="guide-item required">
                <span className="guide-icon">✓</span>
                <div className="guide-content">
                  <span className="guide-label">Applicant Name</span>
                  <span className="guide-desc">Full name of applicant (Required)</span>
                </div>
              </div>
              <div className="guide-item required">
                <span className="guide-icon">✓</span>
                <div className="guide-content">
                  <span className="guide-label">Applicant ID</span>
                  <span className="guide-desc">Unique identifier (Required)</span>
                </div>
              </div>
              <div className="guide-item required">
                <span className="guide-icon">✓</span>
                <div className="guide-content">
                  <span className="guide-label">Loan Amount</span>
                  <span className="guide-desc">Requested loan in currency (Required)</span>
                </div>
              </div>
              <div className="guide-item">
                <span className="guide-icon">ℹ️</span>
                <div className="guide-content">
                  <span className="guide-label">Credit Score</span>
                  <span className="guide-desc">300-900 range (Optional)</span>
                </div>
              </div>
              <div className="guide-item">
                <span className="guide-icon">ℹ️</span>
                <div className="guide-content">
                  <span className="guide-label">Annual Income</span>
                  <span className="guide-desc">In currency (Optional)</span>
                </div>
              </div>
              <div className="guide-item">
                <span className="guide-icon">ℹ️</span>
                <div className="guide-content">
                  <span className="guide-label">Sector</span>
                  <span className="guide-desc">Business sector (Optional)</span>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Data Preview Mode */}
          <div className="preview-section">
            <h3 className="upload-title">👁️ PREVIEW DATA</h3>

            {fileData && (
              <>
                <div className="preview-stats">
                  <div className="stat-item">
                    <span className="stat-label">Total Records</span>
                    <span className="stat-value">{fileData.length}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Total Loan Amount</span>
                    <span className="stat-value">₹{(fileData.reduce((sum, a) => sum + a.loanAmount, 0) / 10000000).toFixed(1)}Cr</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Avg Credit Score</span>
                    <span className="stat-value">
                      {fileData.filter(a => a.creditScore).length > 0
                        ? Math.round(fileData.filter(a => a.creditScore).reduce((sum, a) => sum + (a.creditScore || 0), 0) / fileData.filter(a => a.creditScore).length)
                        : 'N/A'}
                    </span>
                  </div>
                </div>

                <div className="preview-table-wrapper">
                  <table className="preview-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Applicant Name</th>
                        <th>ID</th>
                        <th>Company</th>
                        <th>Loan Amount</th>
                        <th>Credit Score</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fileData.slice(0, 10).map((applicant, idx) => (
                        <tr key={idx}>
                          <td>{idx + 1}</td>
                          <td>{applicant.applicantName}</td>
                          <td className="id-cell">{applicant.applicantId}</td>
                          <td>{applicant.companyName || '—'}</td>
                          <td className="amount-cell">₹{(applicant.loanAmount / 100000).toFixed(1)}L</td>
                          <td>{applicant.creditScore || '—'}</td>
                          <td>
                            <span className="status-badge pending">Pending</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {fileData.length > 10 && (
                    <div className="table-note">... and {fileData.length - 10} more records</div>
                  )}
                </div>

                <div className="preview-actions">
                  <motion.button
                    className="btn-cancel"
                    onClick={handleReset}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    ✕ Cancel & Upload Different File
                  </motion.button>
                  <motion.button
                    className="btn-analyze"
                    onClick={handleAnalyzeData}
                    disabled={isProcessing}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isProcessing ? '⏳ Analyzing...' : '🚀 PROCEED WITH ANALYSIS'}
                  </motion.button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </motion.div>
  )
}

export default DataUpload
