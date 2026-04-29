import { describe, it, expect, beforeEach } from 'vitest'
import { ValidationUtils, StepValidation } from '@/utils/validationUtils'
import { useFormValidation, briefingValidationConfig } from '@/composables/useFormValidation'
import type { BriefingFormData } from '@/types/briefing'

describe('ValidationUtils', () => {
  describe('isValidEmail', () => {
    it('should validate correct email addresses', () => {
      expect(ValidationUtils.isValidEmail('test@example.com')).toBe(true)
      expect(ValidationUtils.isValidEmail('user.name+tag@domain.co.uk')).toBe(true)
      expect(ValidationUtils.isValidEmail('user@subdomain.domain.com')).toBe(true)
    })

    it('should reject invalid email addresses', () => {
      expect(ValidationUtils.isValidEmail('invalid-email')).toBe(false)
      expect(ValidationUtils.isValidEmail('test@')).toBe(false)
      expect(ValidationUtils.isValidEmail('@domain.com')).toBe(false)
      expect(ValidationUtils.isValidEmail('test.domain.com')).toBe(false)
    })
  })

  describe('isValidPhone', () => {
    it('should validate correct phone numbers', () => {
      expect(ValidationUtils.isValidPhone('1234567890')).toBe(true)
      expect(ValidationUtils.isValidPhone('+1 (555) 123-4567')).toBe(true)
      expect(ValidationUtils.isValidPhone('+44 20 7946 0958')).toBe(true)
    })

    it('should reject invalid phone numbers', () => {
      expect(ValidationUtils.isValidPhone('123')).toBe(false)
      expect(ValidationUtils.isValidPhone('abcdefghij')).toBe(false)
    })

    it('should allow empty phone numbers (optional field)', () => {
      expect(ValidationUtils.isValidPhone('')).toBe(true)
      expect(ValidationUtils.isValidPhone(null as any)).toBe(true)
    })
  })

  describe('formatPhoneNumber', () => {
    it('should format US phone numbers', () => {
      expect(ValidationUtils.formatPhoneNumber('1234567890')).toBe('(123) 456-7890')
      expect(ValidationUtils.formatPhoneNumber('(123) 456-7890')).toBe('(123) 456-7890')
    })

    it('should handle international numbers', () => {
      expect(ValidationUtils.formatPhoneNumber('441234567890')).toBe('+44 (123) 456-7890')
    })

    it('should return original for invalid formats', () => {
      expect(ValidationUtils.formatPhoneNumber('123')).toBe('123')
      expect(ValidationUtils.formatPhoneNumber('')).toBe('')
    })
  })

  describe('isValidName', () => {
    it('should validate correct names', () => {
      expect(ValidationUtils.isValidName('John Doe')).toBe(true)
      expect(ValidationUtils.isValidName("Mary O'Connor")).toBe(true)
      expect(ValidationUtils.isValidName('Jean-Pierre')).toBe(true)
      expect(ValidationUtils.isValidName('Dr. Smith')).toBe(true)
    })

    it('should reject invalid names', () => {
      expect(ValidationUtils.isValidName('J')).toBe(false)
      expect(ValidationUtils.isValidName('John123')).toBe(false)
      expect(ValidationUtils.isValidName('John@Doe')).toBe(false)
      expect(ValidationUtils.isValidName('')).toBe(false)
    })
  })

  describe('array validation helpers', () => {
    it('should validate non-empty arrays', () => {
      expect(ValidationUtils.isNonEmptyArray(['item'])).toBe(true)
      expect(ValidationUtils.isNonEmptyArray([])).toBe(false)
      expect(ValidationUtils.isNonEmptyArray(null as any)).toBe(false)
    })

    it('should validate array limits', () => {
      expect(ValidationUtils.isArrayWithinLimit(['a', 'b'], 3)).toBe(true)
      expect(ValidationUtils.isArrayWithinLimit(['a', 'b', 'c', 'd'], 3)).toBe(false)
    })
  })
})

describe('StepValidation', () => {
  let mockFormData: BriefingFormData

  beforeEach(() => {
    mockFormData = {
      personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        company: '',
        jobTitle: ''
      },
      companyInfo: {
        industry: '',
        employeeCount: '',
        revenueRange: '',
        techStack: []
      },
      solutionNeeds: {
        challenges: [],
        outcomes: [],
        timeline: '',
        budgetRange: ''
      },
      currentUsage: {
        existingTools: '',
        previousAttempts: false,
        attemptDetails: '',
        technicalTeam: ''
      },
      metadata: {
        serviceType: 'ai-automations',
        startedAt: new Date(),
        source: 'website'
      }
    }
  })

  describe('validateBasicInfo', () => {
    it('should return errors for empty required fields', () => {
      const errors = StepValidation.validateBasicInfo(mockFormData)
      
      expect(errors).toHaveLength(4) // fullName, email, company, jobTitle
      expect(errors.some(e => e.field === 'personalInfo.fullName')).toBe(true)
      expect(errors.some(e => e.field === 'personalInfo.email')).toBe(true)
      expect(errors.some(e => e.field === 'personalInfo.company')).toBe(true)
      expect(errors.some(e => e.field === 'personalInfo.jobTitle')).toBe(true)
    })

    it('should validate email format', () => {
      mockFormData.personalInfo.email = 'invalid-email'
      const errors = StepValidation.validateBasicInfo(mockFormData)
      
      const emailError = errors.find(e => e.field === 'personalInfo.email')
      expect(emailError?.type).toBe('format')
    })

    it('should pass validation with valid data', () => {
      mockFormData.personalInfo = {
        fullName: 'John Doe',
        email: 'john@example.com',
        phone: '(555) 123-4567',
        company: 'Acme Corp',
        jobTitle: 'CEO'
      }
      
      const errors = StepValidation.validateBasicInfo(mockFormData)
      expect(errors).toHaveLength(0)
    })
  })

  describe('validateCompanyDetails', () => {
    it('should return errors for empty required fields', () => {
      const errors = StepValidation.validateCompanyDetails(mockFormData)
      
      expect(errors).toHaveLength(2) // industry, employeeCount
      expect(errors.some(e => e.field === 'companyInfo.industry')).toBe(true)
      expect(errors.some(e => e.field === 'companyInfo.employeeCount')).toBe(true)
    })

    it('should validate tech stack limits', () => {
      mockFormData.companyInfo.techStack = new Array(15).fill('tech')
      const errors = StepValidation.validateCompanyDetails(mockFormData)
      
      const techStackError = errors.find(e => e.field === 'companyInfo.techStack')
      expect(techStackError?.type).toBe('custom')
    })

    it('should pass validation with valid data', () => {
      mockFormData.companyInfo = {
        industry: 'technology',
        employeeCount: '11-50',
        revenueRange: '1m-10m',
        techStack: ['aws', 'react', 'node']
      }
      
      const errors = StepValidation.validateCompanyDetails(mockFormData)
      expect(errors).toHaveLength(0)
    })
  })

  describe('validateSolutionNeeds', () => {
    it('should return errors for empty required fields', () => {
      const errors = StepValidation.validateSolutionNeeds(mockFormData)
      
      expect(errors).toHaveLength(3) // challenges, outcomes, timeline
      expect(errors.some(e => e.field === 'solutionNeeds.challenges')).toBe(true)
      expect(errors.some(e => e.field === 'solutionNeeds.outcomes')).toBe(true)
      expect(errors.some(e => e.field === 'solutionNeeds.timeline')).toBe(true)
    })

    it('should validate array limits', () => {
      mockFormData.solutionNeeds.challenges = new Array(10).fill('challenge')
      mockFormData.solutionNeeds.outcomes = new Array(8).fill({ outcome: 'outcome', priority: 1 })
      
      const errors = StepValidation.validateSolutionNeeds(mockFormData)
      
      const challengesError = errors.find(e => e.field === 'solutionNeeds.challenges')
      const outcomesError = errors.find(e => e.field === 'solutionNeeds.outcomes')
      
      expect(challengesError?.type).toBe('custom')
      expect(outcomesError?.type).toBe('custom')
    })

    it('should pass validation with valid data', () => {
      mockFormData.solutionNeeds = {
        challenges: ['challenge1', 'challenge2'],
        outcomes: [
          { outcome: 'outcome1', priority: 1 },
          { outcome: 'outcome2', priority: 2 }
        ],
        timeline: '3-6-months',
        budgetRange: '50k-100k'
      }
      
      const errors = StepValidation.validateSolutionNeeds(mockFormData)
      expect(errors).toHaveLength(0)
    })
  })

  describe('validateCurrentUsage', () => {
    it('should return errors for empty required fields', () => {
      const errors = StepValidation.validateCurrentUsage(mockFormData)
      
      expect(errors).toHaveLength(2) // previousAttempts, technicalTeam
      expect(errors.some(e => e.field === 'currentUsage.previousAttempts')).toBe(true)
      expect(errors.some(e => e.field === 'currentUsage.technicalTeam')).toBe(true)
    })

    it('should require attempt details when previousAttempts is yes', () => {
      mockFormData.currentUsage.previousAttempts = 'yes' as any
      mockFormData.currentUsage.attemptDetails = ''
      
      const errors = StepValidation.validateCurrentUsage(mockFormData)
      
      const detailsError = errors.find(e => e.field === 'currentUsage.attemptDetails')
      expect(detailsError?.type).toBe('required')
    })

    it('should validate text length limits', () => {
      mockFormData.currentUsage.existingTools = 'a'.repeat(1001)
      
      const errors = StepValidation.validateCurrentUsage(mockFormData)
      
      const toolsError = errors.find(e => e.field === 'currentUsage.existingTools')
      expect(toolsError?.type).toBe('custom')
    })

    it('should pass validation with valid data', () => {
      mockFormData.currentUsage = {
        existingTools: 'Some existing tools',
        previousAttempts: 'no' as any,
        attemptDetails: '',
        technicalTeam: 'full-team'
      }
      
      const errors = StepValidation.validateCurrentUsage(mockFormData)
      expect(errors).toHaveLength(0)
    })
  })

  describe('validateAllSteps', () => {
    it('should return all validation errors across steps', () => {
      const errors = StepValidation.validateAllSteps(mockFormData)
      
      // Should have errors from all steps
      expect(errors.length).toBeGreaterThan(8)
      
      // Should have errors from each step
      expect(errors.some(e => e.field.startsWith('personalInfo.'))).toBe(true)
      expect(errors.some(e => e.field.startsWith('companyInfo.'))).toBe(true)
      expect(errors.some(e => e.field.startsWith('solutionNeeds.'))).toBe(true)
      expect(errors.some(e => e.field.startsWith('currentUsage.'))).toBe(true)
    })
  })

  describe('validateStep', () => {
    it('should validate specific steps', () => {
      const step1Errors = StepValidation.validateStep(1, mockFormData)
      const step2Errors = StepValidation.validateStep(2, mockFormData)
      
      expect(step1Errors.some(e => e.field.startsWith('personalInfo.'))).toBe(true)
      expect(step2Errors.some(e => e.field.startsWith('companyInfo.'))).toBe(true)
    })

    it('should return empty array for invalid step numbers', () => {
      const errors = StepValidation.validateStep(99, mockFormData)
      expect(errors).toHaveLength(0)
    })
  })
})

describe('useFormValidation', () => {
  it('should initialize with empty state', () => {
    const validation = useFormValidation({})
    
    expect(validation.errors.value).toHaveLength(0)
    expect(validation.isValid.value).toBe(true)
    expect(validation.hasErrors.value).toBe(false)
  })

  it('should validate fields according to configuration', () => {
    const config = {
      'test.field': {
        required: true,
        minLength: 3
      }
    }
    
    const validation = useFormValidation(config)
    const testData = { test: { field: 'ab' } }
    
    const errors = validation.validateField(testData, 'test.field')
    expect(errors).toHaveLength(1)
    expect(errors[0].type).toBe('length')
  })

  it('should track touched fields', () => {
    const validation = useFormValidation({})
    
    expect(validation.isFieldTouched('test.field')).toBe(false)
    
    validation.touchField('test.field')
    expect(validation.isFieldTouched('test.field')).toBe(true)
  })

  it('should clear errors', () => {
    const validation = useFormValidation({
      'test.field': { required: true }
    })
    
    validation.validateField({}, 'test.field')
    expect(validation.hasErrors.value).toBe(true)
    
    validation.clearErrors()
    expect(validation.hasErrors.value).toBe(false)
  })
})