import type { ValidationError, BriefingFormData } from '@/types/briefing'

// Validation utility functions
export class ValidationUtils {
  // Email validation
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Phone number validation and formatting
  static isValidPhone(phone: string): boolean {
    if (!phone) return true // Optional field
    const cleaned = phone.replace(/\D/g, '')
    return cleaned.length >= 7 && cleaned.length <= 15
  }

  static formatPhoneNumber(phone: string): string {
    if (!phone) return ''
    
    const cleaned = phone.replace(/\D/g, '')
    
    // US format
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
    }
    
    // International format
    if (cleaned.length > 10) {
      return `+${cleaned.slice(0, -10)} (${cleaned.slice(-10, -7)}) ${cleaned.slice(-7, -4)}-${cleaned.slice(-4)}`
    }
    
    return phone
  }

  // Name validation
  static isValidName(name: string): boolean {
    if (!name || name.trim().length < 2) return false
    return /^[a-zA-Z\s\-'\.]+$/.test(name.trim())
  }

  // Company name validation
  static isValidCompanyName(company: string): boolean {
    if (!company || company.trim().length < 2) return false
    return company.trim().length <= 200
  }

  // Job title validation
  static isValidJobTitle(jobTitle: string): boolean {
    if (!jobTitle || jobTitle.trim().length < 2) return false
    return jobTitle.trim().length <= 100
  }

  // Array validation helpers
  static isNonEmptyArray(arr: any[]): boolean {
    return Array.isArray(arr) && arr.length > 0
  }

  static isArrayWithinLimit(arr: any[], limit: number): boolean {
    return Array.isArray(arr) && arr.length <= limit
  }

  // Text length validation
  static isWithinLength(text: string, min: number = 0, max: number = Infinity): boolean {
    if (!text) return min === 0
    return text.length >= min && text.length <= max
  }

  // Sanitize input text
  static sanitizeText(text: string): string {
    if (!text) return ''
    return text.trim().replace(/\s+/g, ' ')
  }

  // Generate user-friendly error messages
  static generateErrorMessage(field: string, type: string, context?: any): string {
    const fieldLabels: Record<string, string> = {
      'personalInfo.fullName': 'Full Name',
      'personalInfo.email': 'Email Address',
      'personalInfo.phone': 'Phone Number',
      'personalInfo.company': 'Company Name',
      'personalInfo.jobTitle': 'Job Title',
      'companyInfo.industry': 'Industry',
      'companyInfo.employeeCount': 'Company Size',
      'companyInfo.techStack': 'Technology Stack',
      'solutionNeeds.challenges': 'Challenges',
      'solutionNeeds.outcomes': 'Desired Outcomes',
      'solutionNeeds.timeline': 'Timeline',
      'currentUsage.previousAttempts': 'Previous Attempts',
      'currentUsage.attemptDetails': 'Attempt Details',
      'currentUsage.technicalTeam': 'Technical Team'
    }

    const fieldLabel = fieldLabels[field] || field

    switch (type) {
      case 'required':
        return `${fieldLabel} is required`
      case 'email':
        return 'Please enter a valid email address'
      case 'phone':
        return 'Please enter a valid phone number'
      case 'minLength':
        return `${fieldLabel} must be at least ${context?.minLength} characters`
      case 'maxLength':
        return `${fieldLabel} must be no more than ${context?.maxLength} characters`
      case 'format':
        return `Please enter a valid ${fieldLabel.toLowerCase()}`
      case 'arrayEmpty':
        return `Please select at least one ${fieldLabel.toLowerCase()}`
      case 'arrayLimit':
        return `Please select no more than ${context?.limit} ${fieldLabel.toLowerCase()}`
      default:
        return `Please check the ${fieldLabel.toLowerCase()} field`
    }
  }
}

// Step-specific validation functions
export class StepValidation {
  // Validate Step 1: Basic Information
  static validateBasicInfo(formData: BriefingFormData): ValidationError[] {
    const errors: ValidationError[] = []
    const { personalInfo } = formData

    // Full Name validation
    if (!personalInfo.fullName || personalInfo.fullName.trim().length === 0) {
      errors.push({
        field: 'personalInfo.fullName',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('personalInfo.fullName', 'required'),
        severity: 'error'
      })
    } else if (!ValidationUtils.isValidName(personalInfo.fullName)) {
      errors.push({
        field: 'personalInfo.fullName',
        type: 'format',
        message: 'Name can only contain letters, spaces, hyphens, apostrophes, and periods',
        severity: 'error'
      })
    }

    // Email validation
    if (!personalInfo.email || personalInfo.email.trim().length === 0) {
      errors.push({
        field: 'personalInfo.email',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('personalInfo.email', 'required'),
        severity: 'error'
      })
    } else if (!ValidationUtils.isValidEmail(personalInfo.email)) {
      errors.push({
        field: 'personalInfo.email',
        type: 'format',
        message: ValidationUtils.generateErrorMessage('personalInfo.email', 'email'),
        severity: 'error'
      })
    }

    // Phone validation (optional)
    if (personalInfo.phone && !ValidationUtils.isValidPhone(personalInfo.phone)) {
      errors.push({
        field: 'personalInfo.phone',
        type: 'format',
        message: ValidationUtils.generateErrorMessage('personalInfo.phone', 'phone'),
        severity: 'error'
      })
    }

    // Company validation
    if (!personalInfo.company || personalInfo.company.trim().length === 0) {
      errors.push({
        field: 'personalInfo.company',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('personalInfo.company', 'required'),
        severity: 'error'
      })
    } else if (!ValidationUtils.isValidCompanyName(personalInfo.company)) {
      errors.push({
        field: 'personalInfo.company',
        type: 'format',
        message: 'Company name must be between 2 and 200 characters',
        severity: 'error'
      })
    }

    // Job Title validation
    if (!personalInfo.jobTitle || personalInfo.jobTitle.trim().length === 0) {
      errors.push({
        field: 'personalInfo.jobTitle',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('personalInfo.jobTitle', 'required'),
        severity: 'error'
      })
    } else if (!ValidationUtils.isValidJobTitle(personalInfo.jobTitle)) {
      errors.push({
        field: 'personalInfo.jobTitle',
        type: 'format',
        message: 'Job title must be between 2 and 100 characters',
        severity: 'error'
      })
    }

    return errors
  }

  // Validate Step 2: Company Details
  static validateCompanyDetails(formData: BriefingFormData): ValidationError[] {
    const errors: ValidationError[] = []
    const { companyInfo } = formData

    // Industry validation
    if (!companyInfo.industry || companyInfo.industry.trim().length === 0) {
      errors.push({
        field: 'companyInfo.industry',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('companyInfo.industry', 'required'),
        severity: 'error'
      })
    }

    // Employee count validation
    if (!companyInfo.employeeCount || companyInfo.employeeCount.trim().length === 0) {
      errors.push({
        field: 'companyInfo.employeeCount',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('companyInfo.employeeCount', 'required'),
        severity: 'error'
      })
    }

    // Tech stack validation (optional but with length limits)
    if (companyInfo.techStack && companyInfo.techStack.length > 1000) {
      errors.push({
        field: 'companyInfo.techStack',
        type: 'custom',
        message: 'Technology stack description must be no more than 1000 characters',
        severity: 'error'
      })
    }

    return errors
  }

  // Validate Step 3: Solution Needs
  static validateSolutionNeeds(formData: BriefingFormData): ValidationError[] {
    const errors: ValidationError[] = []
    const { solutionNeeds } = formData

    // Challenges validation
    if (!ValidationUtils.isNonEmptyArray(solutionNeeds.challenges)) {
      errors.push({
        field: 'solutionNeeds.challenges',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('solutionNeeds.challenges', 'arrayEmpty'),
        severity: 'error'
      })
    } else if (!ValidationUtils.isArrayWithinLimit(solutionNeeds.challenges, 8)) {
      errors.push({
        field: 'solutionNeeds.challenges',
        type: 'custom',
        message: ValidationUtils.generateErrorMessage('solutionNeeds.challenges', 'arrayLimit', { limit: 8 }),
        severity: 'error'
      })
    }

    // Outcomes validation
    if (!ValidationUtils.isNonEmptyArray(solutionNeeds.outcomes)) {
      errors.push({
        field: 'solutionNeeds.outcomes',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('solutionNeeds.outcomes', 'arrayEmpty'),
        severity: 'error'
      })
    } else if (!ValidationUtils.isArrayWithinLimit(solutionNeeds.outcomes, 6)) {
      errors.push({
        field: 'solutionNeeds.outcomes',
        type: 'custom',
        message: ValidationUtils.generateErrorMessage('solutionNeeds.outcomes', 'arrayLimit', { limit: 6 }),
        severity: 'error'
      })
    }

    // Timeline validation
    if (!solutionNeeds.timeline || solutionNeeds.timeline.trim().length === 0) {
      errors.push({
        field: 'solutionNeeds.timeline',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('solutionNeeds.timeline', 'required'),
        severity: 'error'
      })
    }

    return errors
  }

  // Validate Step 4: Current Usage
  static validateCurrentUsage(formData: BriefingFormData): ValidationError[] {
    const errors: ValidationError[] = []
    const { currentUsage } = formData

    // Previous attempts validation
    if (!currentUsage.previousAttempts) {
      errors.push({
        field: 'currentUsage.previousAttempts',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('currentUsage.previousAttempts', 'required'),
        severity: 'error'
      })
    }

    // Attempt details validation (conditional)
    if (currentUsage.previousAttempts === 'yes' && 
        (!currentUsage.attemptDetails || currentUsage.attemptDetails.trim().length === 0)) {
      errors.push({
        field: 'currentUsage.attemptDetails',
        type: 'required',
        message: 'Please provide details about your previous attempts',
        severity: 'error'
      })
    }

    // Technical team validation
    if (!currentUsage.technicalTeam || currentUsage.technicalTeam.trim().length === 0) {
      errors.push({
        field: 'currentUsage.technicalTeam',
        type: 'required',
        message: ValidationUtils.generateErrorMessage('currentUsage.technicalTeam', 'required'),
        severity: 'error'
      })
    }

    // Text length validations
    if (currentUsage.existingTools && currentUsage.existingTools.length > 1000) {
      errors.push({
        field: 'currentUsage.existingTools',
        type: 'custom',
        message: 'Description must be no more than 1000 characters',
        severity: 'error'
      })
    }

    if (currentUsage.attemptDetails && currentUsage.attemptDetails.length > 1000) {
      errors.push({
        field: 'currentUsage.attemptDetails',
        type: 'custom',
        message: 'Details must be no more than 1000 characters',
        severity: 'error'
      })
    }

    return errors
  }

  // Validate entire form
  static validateAllSteps(formData: BriefingFormData): ValidationError[] {
    return [
      ...this.validateBasicInfo(formData),
      ...this.validateCompanyDetails(formData),
      ...this.validateSolutionNeeds(formData),
      ...this.validateCurrentUsage(formData)
    ]
  }

  // Get validation errors for specific step
  static validateStep(stepNumber: number, formData: BriefingFormData): ValidationError[] {
    switch (stepNumber) {
      case 1:
        return this.validateBasicInfo(formData)
      case 2:
        return this.validateCompanyDetails(formData)
      case 3:
        return this.validateSolutionNeeds(formData)
      case 4:
        return this.validateCurrentUsage(formData)
      default:
        return []
    }
  }
}

// Accessibility helpers for validation
export class ValidationAccessibility {
  // Generate ARIA attributes for form fields
  static getAriaAttributes(fieldName: string, hasError: boolean, errorMessage?: string) {
    const attributes: Record<string, string> = {}
    
    if (hasError) {
      attributes['aria-invalid'] = 'true'
      attributes['aria-describedby'] = `${fieldName}-error`
    } else {
      attributes['aria-invalid'] = 'false'
    }
    
    return attributes
  }

  // Focus management for validation errors
  static focusFirstErrorField(errors: ValidationError[]) {
    if (errors.length === 0) return
    
    const firstError = errors[0]
    const fieldElement = document.querySelector(`[data-field="${firstError.field}"]`) as HTMLElement
    
    if (fieldElement) {
      fieldElement.focus()
      fieldElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  // Announce validation results to screen readers
  static announceValidationResult(isValid: boolean, errorCount: number) {
    const message = isValid 
      ? 'Form is valid and ready to submit'
      : `Form has ${errorCount} error${errorCount > 1 ? 's' : ''} that need to be fixed`
    
    // Create temporary element for screen reader announcement
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message
    
    document.body.appendChild(announcement)
    
    // Remove after announcement
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }
}