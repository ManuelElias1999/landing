// Data security and privacy utilities

export class SecurityUtils {
  /**
   * Sanitize text input to prevent XSS attacks
   */
  static sanitizeText(input: string): string {
    if (!input || typeof input !== 'string') return ''
    
    return input
      .trim()
      // Remove HTML tags
      .replace(/<[^>]*>/g, '')
      // Escape special characters
      .replace(/[<>&"']/g, (match) => {
        const escapeMap: Record<string, string> = {
          '<': '&lt;',
          '>': '&gt;',
          '&': '&amp;',
          '"': '&quot;',
          "'": '&#x27;'
        }
        return escapeMap[match] || match
      })
      // Remove potentially dangerous characters
      .replace(/[\x00-\x1F\x7F]/g, '')
      // Limit length to prevent buffer overflow
      .substring(0, 10000)
  }

  /**
   * Sanitize email input
   */
  static sanitizeEmail(email: string): string {
    if (!email || typeof email !== 'string') return ''
    
    return email
      .trim()
      .toLowerCase()
      // Remove any characters that aren't valid in email addresses
      .replace(/[^a-z0-9@._+-]/g, '')
      // Limit length
      .substring(0, 254)
  }

  /**
   * Sanitize phone number input
   */
  static sanitizePhone(phone: string): string {
    if (!phone || typeof phone !== 'string') return ''
    
    return phone
      .trim()
      // Keep only digits, spaces, parentheses, hyphens, and plus sign
      .replace(/[^0-9\s\(\)\-\+\.]/g, '')
      // Limit length
      .substring(0, 20)
  }

  /**
   * Sanitize URL input
   */
  static sanitizeUrl(url: string): string {
    if (!url || typeof url !== 'string') return ''
    
    try {
      const parsedUrl = new URL(url)
      // Only allow http and https protocols
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        return ''
      }
      return parsedUrl.toString()
    } catch {
      return ''
    }
  }

  /**
   * Sanitize array of strings
   */
  static sanitizeArray(arr: string[]): string[] {
    if (!Array.isArray(arr)) return []
    
    return arr
      .filter(item => typeof item === 'string')
      .map(item => this.sanitizeText(item))
      .filter(item => item.length > 0)
      .slice(0, 100) // Limit array size
  }

  /**
   * Validate and sanitize form data
   */
  static sanitizeFormData(data: any): any {
    if (!data || typeof data !== 'object') return {}
    
    const sanitized: any = {}
    
    for (const [key, value] of Object.entries(data)) {
      // Skip functions and undefined values
      if (typeof value === 'function' || value === undefined) continue
      
      // Sanitize based on field type
      if (key.toLowerCase().includes('email')) {
        sanitized[key] = this.sanitizeEmail(value as string)
      } else if (key.toLowerCase().includes('phone')) {
        sanitized[key] = this.sanitizePhone(value as string)
      } else if (key.toLowerCase().includes('url') || key.toLowerCase().includes('website')) {
        sanitized[key] = this.sanitizeUrl(value as string)
      } else if (Array.isArray(value)) {
        sanitized[key] = this.sanitizeArray(value)
      } else if (typeof value === 'string') {
        sanitized[key] = this.sanitizeText(value)
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this.sanitizeFormData(value)
      } else if (typeof value === 'number' || typeof value === 'boolean') {
        sanitized[key] = value
      }
    }
    
    return sanitized
  }

  /**
   * Generate secure random string for session IDs
   */
  static generateSecureId(length: number = 32): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    
    // Use crypto.getRandomValues if available
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const array = new Uint8Array(length)
      crypto.getRandomValues(array)
      
      for (let i = 0; i < length; i++) {
        result += chars[array[i] % chars.length]
      }
    } else {
      // Fallback to Math.random (less secure)
      for (let i = 0; i < length; i++) {
        result += chars[Math.floor(Math.random() * chars.length)]
      }
    }
    
    return result
  }

  /**
   * Hash sensitive data (simple hash for client-side)
   */
  static async hashData(data: string): Promise<string> {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const encoder = new TextEncoder()
      const dataBuffer = encoder.encode(data)
      const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer)
      const hashArray = Array.from(new Uint8Array(hashBuffer))
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
    }
    
    // Fallback simple hash (not cryptographically secure)
    let hash = 0
    for (let i = 0; i < data.length; i++) {
      const char = data.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(16)
  }

  /**
   * Validate data integrity
   */
  static validateDataIntegrity(data: any): boolean {
    try {
      // Check for common injection patterns
      const jsonString = JSON.stringify(data)
      const suspiciousPatterns = [
        /<script/i,
        /javascript:/i,
        /on\w+\s*=/i,
        /eval\s*\(/i,
        /expression\s*\(/i,
        /vbscript:/i,
        /data:text\/html/i
      ]
      
      return !suspiciousPatterns.some(pattern => pattern.test(jsonString))
    } catch {
      return false
    }
  }

  /**
   * Encrypt data for local storage (simple XOR encryption)
   */
  static encryptForStorage(data: string, key: string): string {
    let encrypted = ''
    for (let i = 0; i < data.length; i++) {
      encrypted += String.fromCharCode(
        data.charCodeAt(i) ^ key.charCodeAt(i % key.length)
      )
    }
    return btoa(encrypted)
  }

  /**
   * Decrypt data from local storage
   */
  static decryptFromStorage(encryptedData: string, key: string): string {
    try {
      const encrypted = atob(encryptedData)
      let decrypted = ''
      for (let i = 0; i < encrypted.length; i++) {
        decrypted += String.fromCharCode(
          encrypted.charCodeAt(i) ^ key.charCodeAt(i % key.length)
        )
      }
      return decrypted
    } catch {
      return ''
    }
  }

  /**
   * Check if data contains PII (Personally Identifiable Information)
   */
  static containsPII(data: any): boolean {
    const piiPatterns = [
      // Social Security Numbers
      /\b\d{3}-?\d{2}-?\d{4}\b/,
      // Credit Card Numbers
      /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/,
      // Phone Numbers
      /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/,
      // Email addresses
      /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/
    ]
    
    const dataString = JSON.stringify(data).toLowerCase()
    return piiPatterns.some(pattern => pattern.test(dataString))
  }

  /**
   * Mask sensitive data for logging
   */
  static maskSensitiveData(data: any): any {
    if (typeof data !== 'object' || data === null) return data
    
    const masked = { ...data }
    const sensitiveFields = ['password', 'ssn', 'creditcard', 'token', 'key', 'secret']
    
    for (const [key, value] of Object.entries(masked)) {
      const lowerKey = key.toLowerCase()
      
      if (sensitiveFields.some(field => lowerKey.includes(field))) {
        masked[key] = '***MASKED***'
      } else if (lowerKey.includes('email') && typeof value === 'string') {
        const [local, domain] = value.split('@')
        if (local && domain) {
          masked[key] = `${local.substring(0, 2)}***@${domain}`
        }
      } else if (lowerKey.includes('phone') && typeof value === 'string') {
        masked[key] = value.replace(/\d(?=\d{4})/g, '*')
      } else if (typeof value === 'object') {
        masked[key] = this.maskSensitiveData(value)
      }
    }
    
    return masked
  }
}

// Privacy compliance utilities
export class PrivacyUtils {
  private static readonly CONSENT_STORAGE_KEY = 'skylos-privacy-consent'
  private static readonly CONSENT_VERSION = '1.0'

  /**
   * Check if user has given consent
   */
  static hasConsent(): boolean {
    try {
      const consent = localStorage.getItem(this.CONSENT_STORAGE_KEY)
      if (!consent) return false
      
      const consentData = JSON.parse(consent)
      return consentData.version === this.CONSENT_VERSION && consentData.granted === true
    } catch {
      return false
    }
  }

  /**
   * Record user consent
   */
  static recordConsent(granted: boolean, categories: string[] = []): void {
    const consentData = {
      granted,
      categories,
      version: this.CONSENT_VERSION,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent
    }
    
    try {
      localStorage.setItem(this.CONSENT_STORAGE_KEY, JSON.stringify(consentData))
    } catch (error) {
      console.warn('Failed to record consent:', error)
    }
  }

  /**
   * Get consent details
   */
  static getConsentDetails(): any {
    try {
      const consent = localStorage.getItem(this.CONSENT_STORAGE_KEY)
      return consent ? JSON.parse(consent) : null
    } catch {
      return null
    }
  }

  /**
   * Clear all stored data (for data deletion requests)
   */
  static clearAllData(): void {
    try {
      // Clear localStorage items related to briefing
      const keys = Object.keys(localStorage)
      keys.forEach(key => {
        if (key.startsWith('skylos-') || key.startsWith('briefing-')) {
          localStorage.removeItem(key)
        }
      })
      
      // Clear sessionStorage
      sessionStorage.clear()
      
      // Clear any cookies (if we had any)
      document.cookie.split(";").forEach(cookie => {
        const eqPos = cookie.indexOf("=")
        const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`
      })
    } catch (error) {
      console.warn('Failed to clear data:', error)
    }
  }

  /**
   * Export user data (for data portability requests)
   */
  static exportUserData(): any {
    try {
      const userData: any = {}
      
      // Collect briefing data
      const keys = Object.keys(localStorage)
      keys.forEach(key => {
        if (key.startsWith('skylos-') || key.startsWith('briefing-')) {
          try {
            userData[key] = JSON.parse(localStorage.getItem(key) || '{}')
          } catch {
            userData[key] = localStorage.getItem(key)
          }
        }
      })
      
      // Add metadata
      userData._metadata = {
        exportDate: new Date().toISOString(),
        version: '1.0',
        source: 'Skylos Briefing System'
      }
      
      return userData
    } catch (error) {
      console.warn('Failed to export user data:', error)
      return {}
    }
  }

  /**
   * Check if we need to show privacy notice
   */
  static shouldShowPrivacyNotice(): boolean {
    return !this.hasConsent()
  }

  /**
   * Get privacy policy URL
   */
  static getPrivacyPolicyUrl(): string {
    return '/privacy-policy' // This would be configured based on environment
  }

  /**
   * Get terms of service URL
   */
  static getTermsOfServiceUrl(): string {
    return '/terms-of-service' // This would be configured based on environment
  }

  /**
   * Log privacy-compliant event
   */
  static logEvent(eventName: string, data: any = {}): void {
    if (!this.hasConsent()) return
    
    try {
      const sanitizedData = SecurityUtils.maskSensitiveData(data)
      const event = {
        name: eventName,
        data: sanitizedData,
        timestamp: new Date().toISOString(),
        sessionId: SecurityUtils.generateSecureId(16)
      }
      
      // In a real implementation, this would send to analytics service
      console.log('Privacy-compliant event:', event)
    } catch (error) {
      console.warn('Failed to log event:', error)
    }
  }
}