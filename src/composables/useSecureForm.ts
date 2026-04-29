import { ref, computed, watch } from 'vue'
import { SecurityUtils, PrivacyUtils } from '@/utils/security'
import type { BriefingFormData } from '@/types/briefing'

export function useSecureForm() {
  const hasConsent = ref(PrivacyUtils.hasConsent())
  const encryptionKey = ref(SecurityUtils.generateSecureId(16))

  // Watch for consent changes
  watch(() => PrivacyUtils.hasConsent(), (newConsent) => {
    hasConsent.value = newConsent
  })

  /**
   * Sanitize form data before processing
   */
  const sanitizeFormData = (data: BriefingFormData): BriefingFormData => {
    return SecurityUtils.sanitizeFormData(data) as BriefingFormData
  }

  /**
   * Validate form data integrity
   */
  const validateDataIntegrity = (data: any): boolean => {
    return SecurityUtils.validateDataIntegrity(data)
  }

  /**
   * Securely store form data
   */
  const secureStore = (key: string, data: any): boolean => {
    if (!hasConsent.value) {
      console.warn('Cannot store data without user consent')
      return false
    }

    try {
      // Sanitize data before storing
      const sanitizedData = SecurityUtils.sanitizeFormData(data)
      
      // Validate data integrity
      if (!SecurityUtils.validateDataIntegrity(sanitizedData)) {
        console.warn('Data integrity validation failed')
        return false
      }

      // Encrypt sensitive data
      const dataString = JSON.stringify(sanitizedData)
      const encryptedData = SecurityUtils.encryptForStorage(dataString, encryptionKey.value)
      
      // Store with timestamp and integrity hash
      const storageData = {
        data: encryptedData,
        timestamp: new Date().toISOString(),
        version: '1.0',
        hash: SecurityUtils.hashData(dataString)
      }
      
      localStorage.setItem(key, JSON.stringify(storageData))
      
      // Log privacy-compliant event
      PrivacyUtils.logEvent('data_stored', { key, dataSize: dataString.length })
      
      return true
    } catch (error) {
      console.error('Failed to securely store data:', error)
      return false
    }
  }

  /**
   * Securely retrieve form data
   */
  const secureRetrieve = (key: string): any => {
    if (!hasConsent.value) {
      return null
    }

    try {
      const storedData = localStorage.getItem(key)
      if (!storedData) return null

      const storageData = JSON.parse(storedData)
      
      // Decrypt data
      const decryptedString = SecurityUtils.decryptFromStorage(
        storageData.data, 
        encryptionKey.value
      )
      
      if (!decryptedString) return null

      const data = JSON.parse(decryptedString)
      
      // Validate data integrity
      if (!SecurityUtils.validateDataIntegrity(data)) {
        console.warn('Retrieved data failed integrity check')
        return null
      }

      // Verify hash if available
      if (storageData.hash) {
        const currentHash = SecurityUtils.hashData(decryptedString)
        if (currentHash !== storageData.hash) {
          console.warn('Data hash mismatch - possible tampering')
          return null
        }
      }

      return data
    } catch (error) {
      console.error('Failed to securely retrieve data:', error)
      return null
    }
  }

  /**
   * Securely delete stored data
   */
  const secureDelete = (key: string): boolean => {
    try {
      localStorage.removeItem(key)
      PrivacyUtils.logEvent('data_deleted', { key })
      return true
    } catch (error) {
      console.error('Failed to delete data:', error)
      return false
    }
  }

  /**
   * Check if data contains PII
   */
  const containsPII = (data: any): boolean => {
    return SecurityUtils.containsPII(data)
  }

  /**
   * Mask sensitive data for logging
   */
  const maskSensitiveData = (data: any): any => {
    return SecurityUtils.maskSensitiveData(data)
  }

  /**
   * Generate secure session ID
   */
  const generateSecureSessionId = (): string => {
    return SecurityUtils.generateSecureId(32)
  }

  /**
   * Validate email format and security
   */
  const validateSecureEmail = (email: string): { isValid: boolean; sanitized: string } => {
    const sanitized = SecurityUtils.sanitizeEmail(email)
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sanitized) && sanitized.length > 0
    
    return { isValid, sanitized }
  }

  /**
   * Validate phone format and security
   */
  const validateSecurePhone = (phone: string): { isValid: boolean; sanitized: string } => {
    const sanitized = SecurityUtils.sanitizePhone(phone)
    const isValid = sanitized.length >= 7 && sanitized.length <= 20
    
    return { isValid, sanitized }
  }

  /**
   * Rate limiting for form submissions
   */
  const rateLimiter = (() => {
    const attempts = ref<number[]>([])
    const maxAttempts = 5
    const timeWindow = 60000 // 1 minute

    return {
      canSubmit: computed(() => {
        const now = Date.now()
        // Remove old attempts
        attempts.value = attempts.value.filter(time => now - time < timeWindow)
        return attempts.value.length < maxAttempts
      }),
      recordAttempt: () => {
        attempts.value.push(Date.now())
      },
      getRemainingAttempts: computed(() => {
        const now = Date.now()
        attempts.value = attempts.value.filter(time => now - time < timeWindow)
        return Math.max(0, maxAttempts - attempts.value.length)
      }),
      getTimeUntilReset: computed(() => {
        if (attempts.value.length === 0) return 0
        const oldestAttempt = Math.min(...attempts.value)
        const resetTime = oldestAttempt + timeWindow
        return Math.max(0, resetTime - Date.now())
      })
    }
  })()

  /**
   * CSRF protection token
   */
  const csrfToken = ref(SecurityUtils.generateSecureId(32))
  
  const generateCSRFToken = (): string => {
    csrfToken.value = SecurityUtils.generateSecureId(32)
    return csrfToken.value
  }

  const validateCSRFToken = (token: string): boolean => {
    return token === csrfToken.value
  }

  return {
    // State
    hasConsent,
    csrfToken: computed(() => csrfToken.value),
    rateLimiter,

    // Data sanitization and validation
    sanitizeFormData,
    validateDataIntegrity,
    containsPII,
    maskSensitiveData,

    // Secure storage
    secureStore,
    secureRetrieve,
    secureDelete,

    // Field validation
    validateSecureEmail,
    validateSecurePhone,

    // Security utilities
    generateSecureSessionId,
    generateCSRFToken,
    validateCSRFToken
  }
}

// Composable for privacy compliance
export function usePrivacyCompliance() {
  const consentGiven = ref(PrivacyUtils.hasConsent())
  const consentDetails = ref(PrivacyUtils.getConsentDetails())

  const updateConsent = () => {
    consentGiven.value = PrivacyUtils.hasConsent()
    consentDetails.value = PrivacyUtils.getConsentDetails()
  }

  const requestDataDeletion = async (): Promise<boolean> => {
    try {
      PrivacyUtils.clearAllData()
      updateConsent()
      return true
    } catch (error) {
      console.error('Failed to delete user data:', error)
      return false
    }
  }

  const exportUserData = (): any => {
    return PrivacyUtils.exportUserData()
  }

  const downloadUserData = (): void => {
    const userData = exportUserData()
    const dataBlob = new Blob([JSON.stringify(userData, null, 2)], {
      type: 'application/json'
    })
    
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `skylos-user-data-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const logPrivacyEvent = (eventName: string, data: any = {}): void => {
    PrivacyUtils.logEvent(eventName, data)
  }

  return {
    // State
    consentGiven: computed(() => consentGiven.value),
    consentDetails: computed(() => consentDetails.value),

    // Methods
    updateConsent,
    requestDataDeletion,
    exportUserData,
    downloadUserData,
    logPrivacyEvent
  }
}