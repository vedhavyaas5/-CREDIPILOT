/**
 * Email Notification System for Banking Platform
 * Automated decision notifications and alerts
 */

export interface EmailNotification {
  recipientEmail: string
  recipientName: string
  applicantId: string
  decision: 'approved' | 'flagged' | 'rejected'
  interestRate?: number
  loanAmount?: number
  recommendedAmount?: number
  reasons?: string[]
}

export interface NotificationLog {
  id: string
  timestamp: string
  status: 'sent' | 'failed' | 'pending'
  recipientEmail: string
  subject: string
  decision: string
}

/**
 * Generate approval notification email
 */
export const generateApprovalEmail = (notification: EmailNotification): string => {
  return `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; color: #333; line-height: 1.6; }
        .container { max-width: 600px; margin: 0 auto; background: #f9fafb; padding: 20px; }
        .header { background: #10b981; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: white; padding: 30px; }
        .footer { background: #f3f4f6; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; }
        .highlight { background: #d1fae5; padding: 15px; border-left: 4px solid #10b981; margin: 20px 0; }
        .button { background: #10b981; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0; }
        .details { background: #f3f4f6; padding: 15px; border-radius: 6px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎉 LOAN APPROVED!</h1>
        </div>
        <div class="content">
            <p>Dear ${notification.recipientName},</p>
            
            <p>We are delighted to inform you that your loan application (Reference: <strong>${notification.applicantId}</strong>) has been <strong style="color: #10b981;">APPROVED</strong>!</p>
            
            <div class="highlight">
                <h3>Congratulations! 🎊</h3>
                <p>Your application meets our approval criteria. You can now proceed with the next steps.</p>
            </div>

            <h3>Loan Details:</h3>
            <div class="details">
                <p><strong>Approved Loan Amount:</strong> ₹${(notification.recommendedAmount || notification.loanAmount || 0 / 100000).toFixed(1)} Lakhs</p>
                <p><strong>Interest Rate:</strong> ${(notification.interestRate || 0).toFixed(2)}% p.a.</p>
                <p><strong>Reference Number:</strong> ${notification.applicantId}</p>
                <p><strong>Status:</strong> <span style="color: #10b981; font-weight: bold;">✓ APPROVED</span></p>
            </div>

            <p>Our team will contact you shortly with the disbursement details. All loan documents will be prepared and sent to you within 24 hours.</p>

            <a href="https://localhost:5173/dashboard/batch-results" class="button">View Full Details</a>

            <p><strong>Next Steps:</strong></p>
            <ol>
                <li>Review the loan agreement</li>
                <li>Complete final verification</li>
                <li>Sign the loan documents</li>
                <li>Receive loan disbursement</li>
            </ol>

            <p>If you have any questions, please contact our support team at support@banks.com or call +91-1800-CREDIPILOT.</p>

            <p>Best regards,<br/>
            <strong>CrediPilot Banking Platform</strong><br/>
            Automated Credit Underwriting System</p>
        </div>
        <div class="footer">
            <p>© 2026 CrediPilot. All rights reserved. | Confidential - for authorized recipients only</p>
        </div>
    </div>
</body>
</html>
  `
}

/**
 * Generate flagged/review notification email
 */
export const generateFlaggedEmail = (notification: EmailNotification): string => {
  return `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; color: #333; line-height: 1.6; }
        .container { max-width: 600px; margin: 0 auto; background: #f9fafb; padding: 20px; }
        .header { background: #f59e0b; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: white; padding: 30px; }
        .footer { background: #f3f4f6; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; }
        .highlight { background: #fef3c7; padding: 15px; border-left: 4px solid #f59e0b; margin: 20px 0; }
        .button { background: #f59e0b; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0; }
        .details { background: #f3f4f6; padding: 15px; border-radius: 6px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>⏳ APPLICATION UNDER REVIEW</h1>
        </div>
        <div class="content">
            <p>Dear ${notification.recipientName},</p>
            
            <p>Thank you for submitting your loan application (Reference: <strong>${notification.applicantId}</strong>). We have received and reviewed your application.</p>
            
            <div class="highlight">
                <h3>Status: Under Review</h3>
                <p>Your application requires additional review by our team. We will contact you shortly with next steps or any questions.</p>
            </div>

            <h3>What's Next?</h3>
            <p>Our team will:</p>
            <ul>
                <li>Complete thorough analysis of your application</li>
                <li>Reach out for any additional documentation if needed</li>
                <li>Provide a final decision within 2-3 business days</li>
            </ul>

            <p><strong>In the meantime, you may need to provide:</strong></p>
            <div class="details">
                ${notification.reasons?.map(reason => `<p>• ${reason}</p>`).join('') || '<p>• Additional financial statements</p><p>• Business documentation</p><p>• Proof of assets</p>'}
            </div>

            <a href="https://localhost:5173/dashboard/batch-results" class="button">Check Application Status</a>

            <p>If you wish to expedite the process, please contact our support team immediately.</p>

            <p>Best regards,<br/>
            <strong>CrediPilot Banking Platform</strong><br/>
            Automated Credit Underwriting System</p>
        </div>
        <div class="footer">
            <p>© 2026 CrediPilot. All rights reserved. | Confidential - for authorized recipients only</p>
        </div>
    </div>
</body>
</html>
  `
}

/**
 * Generate rejection notification email
 */
export const generateRejectionEmail = (notification: EmailNotification): string => {
  return `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; color: #333; line-height: 1.6; }
        .container { max-width: 600px; margin: 0 auto; background: #f9fafb; padding: 20px; }
        .header { background: #ef4444; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: white; padding: 30px; }
        .footer { background: #f3f4f6; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; }
        .highlight { background: #fee2e2; padding: 15px; border-left: 4px solid #ef4444; margin: 20px 0; }
        .button { background: #3b82f6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0; }
        .details { background: #f3f4f6; padding: 15px; border-radius: 6px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📋 APPLICATION DECISION</h1>
        </div>
        <div class="content">
            <p>Dear ${notification.recipientName},</p>
            
            <p>Thank you for applying for a loan with us. We have completed our review of your application (Reference: <strong>${notification.applicantId}</strong>).</p>
            
            <div class="highlight">
                <h3>Decision: Application Not Approved</h3>
                <p>Unfortunately, at this time, we are unable to approve your loan application based on our assessment criteria.</p>
            </div>

            <h3>Reason(s) for Denial:</h3>
            <div class="details">
                ${notification.reasons?.map(reason => `<p>• ${reason}</p>`).join('') || '<p>• Risk profile does not meet approval criteria</p>'}
            </div>

            <h3>What You Can Do:</h3>
            <ul>
                <li>Reapply in 6 months after addressing the identified concerns</li>
                <li>Request for a reduced loan amount</li>
                <li>Provide additional collateral or a guarantor</li>
                <li>Contact our support for counseling on improving your profile</li>
            </ul>

            <a href="https://localhost:5173/dashboard/contact" class="button">Contact Support</a>

            <p>We appreciate your interest and encourage you to reach out if you have questions about this decision.</p>

            <p>Best regards,<br/>
            <strong>CrediPilot Banking Platform</strong><br/>
            Automated Credit Underwriting System</p>
        </div>
        <div class="footer">
            <p>© 2026 CrediPilot. All rights reserved. | Confidential - for authorized recipients only</p>
        </div>
    </div>
</body>
</html>
  `
}

/**
 * Send notification email (mock implementation - integrate with actual email service)
 */
export const sendEmailNotification = async (notification: EmailNotification): Promise<NotificationLog> => {
  const emailContent = 
    notification.decision === 'approved' ? generateApprovalEmail(notification) :
    notification.decision === 'flagged' ? generateFlaggedEmail(notification) :
    generateRejectionEmail(notification)

  const notificationLog: NotificationLog = {
    id: `EMAIL-${Date.now()}`,
    timestamp: new Date().toISOString(),
    recipientEmail: notification.recipientEmail,
    subject: `Loan Application Decision - ${notification.applicantId}`,
    decision: notification.decision,
    status: 'pending',
  }

  try {
    // Mock email sending (replace with actual API call)
    console.log('📧 Sending email to:', notification.recipientEmail)
    console.log('Decision:', notification.decision)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    notificationLog.status = 'sent'
    console.log('✅ Email sent successfully')
  } catch (error) {
    notificationLog.status = 'failed'
    console.error('❌ Email sending failed:', error)
  }

  return notificationLog
}

/**
 * Bulk send notifications
 */
export const sendBulkNotifications = async (
  notifications: EmailNotification[]
): Promise<NotificationLog[]> => {
  const logs = await Promise.all(
    notifications.map(notification => sendEmailNotification(notification))
  )
  return logs
}

/**
 * Generate notification statistics
 */
export const getNotificationStats = (logs: NotificationLog[]) => {
  return {
    total: logs.length,
    sent: logs.filter(l => l.status === 'sent').length,
    failed: logs.filter(l => l.status === 'failed').length,
    pending: logs.filter(l => l.status === 'pending').length,
    successRate: ((logs.filter(l => l.status === 'sent').length / logs.length) * 100).toFixed(1),
  }
}
