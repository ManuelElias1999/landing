import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { SecurityUtils, PrivacyUtils } from '@/utils/security'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn()
}

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

// Mock crypto
const mockCrypto = {
  getRandomValues: vi.fn(),
  subtle: {
    digest: vi.fn()
  }
}

Object.defineProperty(global, 'crypto', {
  value: mockCrypto
})

describe('SecurityUtils', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('sanitizeText', () => {
    it('should remove HTML tags', () => {
      const input = '<script>alert("xss")</script>Hello World'
      const result = SecurityUtils.sanitizeText(input)
      expect(result).toBe('Hello World')
    })

    it('should escape special characters', () => {
      const input = 'Hello & "World" <test>'
      const result = SecurityUtils.sanitizeText(input)
      expect(result).toBe('Hello &amp; &quot;World&quot; &lt;test&gt;')
    })

    it('should remove control characters', () => {
      const input = 'Hello\x00\x1FWorld\x7F'
      const result = SecurityUtils.sanitizeText(input)
      expect(result).toBe('HelloWorld')
    })

    it('should limit length', () => {
      const input = 'a'.repeat(20000)
      const result = SecurityUtils.sanitizeText(input)
      expect(result.length).toBe(10000)
    })

    it('should handle non-string input', () => {
      expect(SecurityUtils.sanitizeText(null as any)).toBe('')
      expect(SecurityUtils.sanitizeText(undefined as any)).toBe('')
      expect(SecurityUtils.sanitizeText(123 as any)).toBe('')
    })
  })

  describe('sanitizeEmail', () => {
    it('should sanitize valid email', () => {
      const input = 'Test.Email+Tag@Example.COM'
      const result = SecurityUtils.sanitizeEmail(input)
      expect(result).toBe('test.email+tag@example.com')
    })

    it('should remove invalid characters', () => {
      const input = 'test<script>@example.com'
      const result = SecurityUtils.sanitizeEmail(input)
      expect(result).toBe('test@example.com')
    })

    it('should limit length', () => {
      const input = 'a'.repeat(300) + '@example.com'
      const result = SecurityUtils.sanitizeEmail(input)
      expect(result.length).toBe(254)
    })
  })

  describe('sanitizePhone', () => {
    it('should keep valid phone characters', () => {
      const input = '+1 (555) 123-4567'
      const result = SecurityUtils.sanitizePhone(input)
      expect(result).toBe('+1 (555) 123-4567')
    })

    it('should remove invalid characters', () => {
      const input = '+1<script>(555)123-4567'
      const result = SecurityUtils.sanitizePhone(input)
      expect(result).toBe('+1(555)123-4567')
    })

    it('should limit length', () => {
      const input = '1'.repeat(50)
      const result = SecurityUtils.sanitizePhone(input)
      expect(result.length).toBe(20)
    })
  })

  describe('sanitizeUrl', () => {
    it('should allow valid HTTPS URLs', () => {
      const input = 'https://example.com/path'
      const result = SecurityUtils.sanitizeUrl(input)
      expect(result).toBe('https://example.com/path')
    })

    it('should allow valid HTTP URLs', () => {
      const input = 'http://example.com'
      const result = SecurityUtils.sanitizeUrl(input)
      expect(result).toBe('http://example.com/')
    })

    it('should reject javascript URLs', () => {
      const input = 'javascript:alert("xss")'
      const result = SecurityUtils.sanitizeUrl(input)
      expect(result).toBe('')
    })

    it('should reject data URLs', () => {
      const input = 'data:text/html,<script>alert("xss")</script>'
      const result = SecurityUtils.sanitizeUrl(input)
      expect(result).toBe('')
    })

    it('should handle invalid URLs', () => {
      const input = 'not-a-url'
      const result = SecurityUtils.sanitizeUrl(input)
      expect(result).toBe('')
    })
  })

  describe('sanitizeArray', () => {
    it('should sanitize array of strings', () => {
      const input = ['<script>test</script>', 'valid string', 123 as any, null as any]
      const result = SecurityUtils.sanitizeArray(input)
      expect(result).toEqual(['test', 'valid string'])
    })

    it('should limit array size', () => {
      const input = Array(200).fill('test')
      const result = SecurityUtils.sanitizeArray(input)
      expect(result.length).toBe(100)
    })

    it('should handle non-array input', () => {
      const result = SecurityUtils.sanitizeArray('not an array' as any)
      expect(result).toEqual([])
    })
  })

  describe('sanitizeFormData', () => {
    it('should sanitize nested form data', () => {
      const input = {
        name: '<script>alert("xss")</script>John',
        email: 'JOHN@EXAMPLE.COM',
        phone: '+1<script>(555)123-4567',
        tags: ['<script>tag1</script>', 'tag2'],
        nested: {
          field: 'value & "test"'
        }
      }

      const result = SecurityUtils.sanitizeFormData(input)
      
      expect(result.name).toBe('John')
      expect(result.email).toBe('john@example.com')
      expect(result.phone).toBe('+1(555)123-4567')
      expect(result.tags).toEqual(['tag1', 'tag2'])
      expect(result.nested.field).toBe('value &amp; &quot;test&quot;')
    })

    it('should handle non-object input', () => {
      expect(SecurityUtils.sanitizeFormData(null)).toEqual({})
      expect(SecurityUtils.sanitizeFormData('string')).toEqual({})
    })

    it('should skip functions and undefined values', () => {
      const input = {
        validField: 'test',
        functionField: () => {},
        undefinedField: undefined,
        nullField: null
      }

      const result = SecurityUtils.sanitizeFormData(input)
      
      expect(result.validField).toBe('test')
      expect(result.functionField).toBeUndefined()
      expect(result.undefinedField).toBeUndefined()
      expect(result.nullField).toBeNull()
    })
  })

  describe('generateSecureId', () => {
    it('should generate ID of specified length', () => {
      const id = SecurityUtils.generateSecureId(16)
      expect(id.length).toBe(16)
    })

    it('should generate different IDs', () => {
      const id1 = SecurityUtils.generateSecureId()
      const id2 = SecurityUtils.generateSecureId()
      expect(id1).not.toBe(id2)
    })

    it('should use crypto.getRandomValues when available', () => {
      const mockArray = new Uint8Array([1, 2, 3, 4, 5])
      mockCrypto.getRandomValues.mockImplementation((array) => {
        for (let i = 0; i < array.length; i++) {
          array[i] = mockArray[i % mockArray.length]
        }
        return array
      })

      const id = SecurityUtils.generateSecureId(5)
      expect(mockCrypto.getRandomValues).toHaveBeenCalled()
      expect(id.length).toBe(5)
    })
  })

  describe('validateDataIntegrity', () => {
    it('should pass valid data', () => {
      const data = { name: 'John', email: 'john@example.com' }
      expect(SecurityUtils.validateDataIntegrity(data)).toBe(true)
    })

    it('should reject data with script tags', () => {
      const data = { name: '<script>alert("xss")</script>' }
      expect(SecurityUtils.validateDataIntegrity(data)).toBe(false)
    })

    it('should reject data with javascript URLs', () => {
      const data = { url: 'javascript:alert("xss")' }
      expect(SecurityUtils.validateDataIntegrity(data)).toBe(false)
    })

    it('should reject data with event handlers', () => {
      const data = { html: '<div onclick="alert()">test</div>' }
      expect(SecurityUtils.validateDataIntegrity(data)).toBe(false)
    })
  })

  describe('encryptForStorage and decryptFromStorage', () => {
    it('should encrypt and decrypt data correctly', () => {
      const data = 'sensitive information'
      const key = 'encryption-key'
      
      const encrypted = SecurityUtils.encryptForStorage(data, key)
      const decrypted = SecurityUtils.decryptFromStorage(encrypted, key)
      
      expect(decrypted).toBe(data)
      expect(encrypted).not.toBe(data)
    })

    it('should handle decryption errors gracefully', () => {
      const result = SecurityUtils.decryptFromStorage('invalid-data', 'key')
      expect(result).toBe('')
    })
  })

  describe('containsPII', () => {
    it('should detect email addresses', () => {
      const data = { message: 'Contact me at john@example.com' }
      expect(SecurityUtils.containsPII(data)).toBe(true)
    })

    it('should detect phone numbers', () => {
      const data = { message: 'Call me at 555-123-4567' }
      expect(SecurityUtils.containsPII(data)).toBe(true)
    })

    it('should detect SSN patterns', () => {
      const data = { message: 'SSN: 123-45-6789' }
      expect(SecurityUtils.containsPII(data)).toBe(true)
    })

    it('should not flag non-PII data', () => {
      const data = { message: 'This is just regular text' }
      expect(SecurityUtils.containsPII(data)).toBe(false)
    })
  })

  describe('maskSensitiveData', () => {
    it('should mask password fields', () => {
      const data = { password: 'secret123', name: 'John' }
      const masked = SecurityUtils.maskSensitiveData(data)
      
      expect(masked.password).toBe('***MASKED***')
      expect(masked.name).toBe('John')
    })

    it('should mask email addresses', () => {
      const data = { email: 'john@example.com', name: 'John' }
      const masked = SecurityUtils.maskSensitiveData(data)
      
      expect(masked.email).toBe('jo***@example.com')
      expect(masked.name).toBe('John')
    })

    it('should mask phone numbers', () => {
      const data = { phone: '555-123-4567', name: 'John' }
      const masked = SecurityUtils.maskSensitiveData(data)
      
      expect(masked.phone).toBe('***-***-4567')
      expect(masked.name).toBe('John')
    })

    it('should handle nested objects', () => {
      const data = {
        user: {
          password: 'secret',
          email: 'john@example.com'
        },
        name: 'John'
      }
      
      const masked = SecurityUtils.maskSensitiveData(data)
      
      expect(masked.user.password).toBe('***MASKED***')
      expect(masked.user.email).toBe('jo***@example.com')
      expect(masked.name).toBe('John')
    })
  })
})

describe('PrivacyUtils', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  describe('hasConsent', () => {
    it('should return false when no consent stored', () => {
      expect(PrivacyUtils.hasConsent()).toBe(false)
    })

    it('should return true when valid consent stored', () => {
      const consentData = {
        granted: true,
        version: '1.0',
        timestamp: new Date().toISOString()
      }
      
      localStorageMock.getItem.mockReturnValue(JSON.stringify(consentData))
      expect(PrivacyUtils.hasConsent()).toBe(true)
    })

    it('should return false for invalid consent version', () => {
      const consentData = {
        granted: true,
        version: '0.9',
        timestamp: new Date().toISOString()
      }
      
      localStorageMock.getItem.mockReturnValue(JSON.stringify(consentData))
      expect(PrivacyUtils.hasConsent()).toBe(false)
    })

    it('should handle corrupted consent data', () => {
      localStorageMock.getItem.mockReturnValue('invalid-json')
      expect(PrivacyUtils.hasConsent()).toBe(false)
    })
  })

  describe('recordConsent', () => {
    it('should store consent with correct structure', () => {
      PrivacyUtils.recordConsent(true, ['necessary', 'functional'])
      
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'skylos-privacy-consent',
        expect.stringContaining('"granted":true')
      )
      
      const storedData = JSON.parse(localStorageMock.setItem.mock.calls[0][1])
      expect(storedData.granted).toBe(true)
      expect(storedData.categories).toEqual(['necessary', 'functional'])
      expect(storedData.version).toBe('1.0')
      expect(storedData.timestamp).toBeDefined()
    })

    it('should handle storage errors gracefully', () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error('Storage error')
      })
      
      // Should not throw
      expect(() => {
        PrivacyUtils.recordConsent(true)
      }).not.toThrow()
    })
  })

  describe('getConsentDetails', () => {
    it('should return consent details when available', () => {
      const consentData = {
        granted: true,
        version: '1.0',
        categories: ['necessary'],
        timestamp: new Date().toISOString()
      }
      
      localStorageMock.getItem.mockReturnValue(JSON.stringify(consentData))
      
      const details = PrivacyUtils.getConsentDetails()
      expect(details).toEqual(consentData)
    })

    it('should return null when no consent stored', () => {
      const details = PrivacyUtils.getConsentDetails()
      expect(details).toBeNull()
    })
  })

  describe('clearAllData', () => {
    it('should clear relevant localStorage items', () => {
      // Mock localStorage.keys
      Object.defineProperty(Storage.prototype, 'keys', {
        value: vi.fn(() => ['skylos-test', 'briefing-data', 'other-data']),
        writable: true
      })
      
      PrivacyUtils.clearAllData()
      
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('skylos-test')
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('briefing-data')
      expect(localStorageMock.removeItem).not.toHaveBeenCalledWith('other-data')
    })
  })

  describe('exportUserData', () => {
    it('should export user data with metadata', () => {
      // Mock localStorage keys and data
      Object.defineProperty(Storage.prototype, 'keys', {
        value: vi.fn(() => ['skylos-test', 'briefing-data']),
        writable: true
      })
      
      localStorageMock.getItem
        .mockReturnValueOnce('{"test": "data1"}')
        .mockReturnValueOnce('{"test": "data2"}')
      
      const exported = PrivacyUtils.exportUserData()
      
      expect(exported['skylos-test']).toEqual({ test: 'data1' })
      expect(exported['briefing-data']).toEqual({ test: 'data2' })
      expect(exported._metadata).toBeDefined()
      expect(exported._metadata.exportDate).toBeDefined()
    })
  })

  describe('shouldShowPrivacyNotice', () => {
    it('should return true when no consent given', () => {
      expect(PrivacyUtils.shouldShowPrivacyNotice()).toBe(true)
    })

    it('should return false when consent given', () => {
      const consentData = {
        granted: true,
        version: '1.0',
        timestamp: new Date().toISOString()
      }
      
      localStorageMock.getItem.mockReturnValue(JSON.stringify(consentData))
      expect(PrivacyUtils.shouldShowPrivacyNotice()).toBe(false)
    })
  })

  describe('logEvent', () => {
    it('should log event when consent given', () => {
      const consentData = {
        granted: true,
        version: '1.0',
        timestamp: new Date().toISOString()
      }
      
      localStorageMock.getItem.mockReturnValue(JSON.stringify(consentData))
      
      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
      
      PrivacyUtils.logEvent('test_event', { data: 'test' })
      
      expect(consoleSpy).toHaveBeenCalledWith(
        'Privacy-compliant event:',
        expect.objectContaining({
          name: 'test_event',
          data: { data: 'test' }
        })
      )
      
      consoleSpy.mockRestore()
    })

    it('should not log event when no consent', () => {
      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
      
      PrivacyUtils.logEvent('test_event', { data: 'test' })
      
      expect(consoleSpy).not.toHaveBeenCalled()
      
      consoleSpy.mockRestore()
    })
  })
})