import { ref, computed, reactive } from 'vue'
import type { ValidationError, ValidationRule, BriefingFormData } from '@/types/briefing'

export interface ValidationConfig {
  [fieldPath: string]: ValidationRule
}

export interface ValidationState {
  errors: ValidationError[]
  touched: Set<string>
  isValidating: boolean
}

export function useFormValidation(config: ValidationConfig) {
  const state = reactive<ValidationState>({
    errors: [],
    touched: new Set(),
    isValidating: false
  })

  // Validation rules for different field types
  const validationRules = {
    email: {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address'
    },
    phone: {
      pattern: /^[\+]?[1-9][\d]{0,15}$/,
      message: 'Please enter a valid phone number'
    },
    required: {
      test: (value: any) => {
        if (Array.isArray(value)) return value.length > 0
        if (typeof value === 'string') return value.trim().length > 0
        return value !== null && value !== undefined && value !== ''
      },
      message: 'This field is required'
    }
  }

  // Get field value from nested object path
  const getFieldValue = (data: any, fieldPath: string): any => {
    return fieldPath.split('.').reduce((obj, key) => obj?.[key], data)
  }

  // Set field as touched
  const touchField = (fieldPath: string) => {
    state.touched.add(fieldPath)
  }

  // Validate a single field
  const validateField = (data: any, fieldPath: string): ValidationError[] => {
    const rule = config[fieldPath]
    if (!rule) return []

    const value = getFieldValue(data, fieldPath)
    const errors: ValidationError[] = []

    // Required validation
    if (rule.required && !validationRules.required.test(value)) {
      errors.push({
        field: fieldPath,
        type: 'required',
        message: rule.custom?.(value) === false ? 
          (typeof rule.custom(value) === 'string' ? rule.custom(value) : validationRules.required.message) :
          validationRules.required.message,
        severity: 'error'
      })
      return errors // Don't continue if required validation fails
    }

    // Skip other validations if field is empty and not required
    if (!rule.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
      return errors
    }

    // Pattern validation
    if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
      const fieldType = fieldPath.includes('email') ? 'email' : 
                       fieldPath.includes('phone') ? 'phone' : 'format'
      const message = validationRules[fieldType as keyof typeof validationRules]?.message || 
                     'Please enter a valid format'
      
      errors.push({
        field: fieldPath,
        type: 'format',
        message,
        severity: 'error'
      })
    }

    // Length validation
    if (rule.minLength && typeof value === 'string' && value.length < rule.minLength) {
      errors.push({
        field: fieldPath,
        type: 'length',
        message: `Must be at least ${rule.minLength} characters`,
        severity: 'error'
      })
    }

    if (rule.maxLength && typeof value === 'string' && value.length > rule.maxLength) {
      errors.push({
        field: fieldPath,
        type: 'length',
        message: `Must be no more than ${rule.maxLength} characters`,
        severity: 'error'
      })
    }

    // Custom validation
    if (rule.custom) {
      const customResult = rule.custom(value)
      if (customResult === false) {
        errors.push({
          field: fieldPath,
          type: 'custom',
          message: 'Please check this field',
          severity: 'error'
        })
      } else if (typeof customResult === 'string') {
        errors.push({
          field: fieldPath,
          type: 'custom',
          message: customResult,
          severity: 'error'
        })
      }
    }

    return errors
  }

  // Validate all fields
  const validateAll = (data: any): ValidationError[] => {
    state.isValidating = true
    const allErrors: ValidationError[] = []

    Object.keys(config).forEach(fieldPath => {
      const fieldErrors = validateField(data, fieldPath)
      allErrors.push(...fieldErrors)
      state.touched.add(fieldPath)
    })

    state.errors = allErrors
    state.isValidating = false
    return allErrors
  }

  // Validate specific field and update state
  const validateFieldAndUpdate = (data: any, fieldPath: string) => {
    touchField(fieldPath)
    const fieldErrors = validateField(data, fieldPath)
    
    // Remove existing errors for this field
    state.errors = state.errors.filter(error => error.field !== fieldPath)
    
    // Add new errors
    state.errors.push(...fieldErrors)
    
    return fieldErrors
  }

  // Get errors for a specific field
  const getFieldErrors = (fieldPath: string): ValidationError[] => {
    return state.errors.filter(error => error.field === fieldPath)
  }

  // Get first error message for a field
  const getFieldError = (fieldPath: string): string => {
    const errors = getFieldErrors(fieldPath)
    return errors.length > 0 ? errors[0].message : ''
  }

  // Check if field has been touched
  const isFieldTouched = (fieldPath: string): boolean => {
    return state.touched.has(fieldPath)
  }

  // Check if field should show error (touched and has error)
  const shouldShowFieldError = (fieldPath: string): boolean => {
    return isFieldTouched(fieldPath) && getFieldErrors(fieldPath).length > 0
  }

  // Check if form is valid
  const isValid = computed(() => state.errors.length === 0)

  // Check if form has any errors
  const hasErrors = computed(() => state.errors.length > 0)

  // Get all error messages
  const errorMessages = computed(() => 
    state.errors.map(error => error.message)
  )

  // Clear all errors
  const clearErrors = () => {
    state.errors = []
    state.touched.clear()
  }

  // Clear errors for specific field
  const clearFieldErrors = (fieldPath: string) => {
    state.errors = state.errors.filter(error => error.field !== fieldPath)
  }

  // Reset validation state
  const reset = () => {
    clearErrors()
    state.isValidating = false
  }

  return {
    // State
    errors: computed(() => state.errors),
    touched: computed(() => state.touched),
    isValidating: computed(() => state.isValidating),
    isValid,
    hasErrors,
    errorMessages,

    // Methods
    validateField: validateFieldAndUpdate,
    validateAll,
    getFieldErrors,
    getFieldError,
    isFieldTouched,
    shouldShowFieldError,
    touchField,
    clearErrors,
    clearFieldErrors,
    reset
  }
}

// Predefined validation configurations for briefing steps
export const briefingValidationConfig = {
  // Step 1: Basic Information
  'personalInfo.fullName': {
    required: true,
    minLength: 2,
    maxLength: 100,
    custom: (value: string) => {
      if (value && !/^[a-zA-Z\s\-'\.]+$/.test(value)) {
        return 'Name can only contain letters, spaces, hyphens, apostrophes, and periods'
      }
      return true
    }
  },
  'personalInfo.email': {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    maxLength: 254
  },
  'personalInfo.phone': {
    required: false,
    pattern: /^[\+]?[1-9][\d\s\-\(\)\.]{7,15}$/,
    custom: (value: string) => {
      if (value && value.replace(/\D/g, '').length < 7) {
        return 'Phone number must have at least 7 digits'
      }
      return true
    }
  },
  'personalInfo.company': {
    required: true,
    minLength: 2,
    maxLength: 200
  },
  'personalInfo.jobTitle': {
    required: true,
    minLength: 2,
    maxLength: 100
  },

  // Step 2: Company Details
  'companyInfo.industry': {
    required: true
  },
  'companyInfo.employeeCount': {
    required: true
  },
  'companyInfo.techStack': {
    required: false,
    custom: (value: string[]) => {
      if (value && value.length > 10) {
        return 'Please select no more than 10 technologies'
      }
      return true
    }
  },

  // Step 3: Solution Needs
  'solutionNeeds.challenges': {
    required: true,
    custom: (value: string[]) => {
      if (!value || value.length === 0) {
        return 'Please select at least one challenge'
      }
      if (value.length > 8) {
        return 'Please select no more than 8 challenges'
      }
      return true
    }
  },
  'solutionNeeds.outcomes': {
    required: true,
    custom: (value: any[]) => {
      if (!value || value.length === 0) {
        return 'Please select at least one desired outcome'
      }
      if (value.length > 6) {
        return 'Please select no more than 6 outcomes'
      }
      return true
    }
  },
  'solutionNeeds.timeline': {
    required: true
  },

  // Step 4: Current Usage
  'currentUsage.existingTools': {
    required: false,
    maxLength: 1000
  },
  'currentUsage.previousAttempts': {
    required: true
  },
  'currentUsage.attemptDetails': {
    required: false,
    maxLength: 1000,
    custom: (value: string, formData: any) => {
      // Only required if previousAttempts is 'yes'
      if (formData?.currentUsage?.previousAttempts === 'yes' && (!value || value.trim().length === 0)) {
        return 'Please provide details about your previous attempts'
      }
      return true
    }
  },
  'currentUsage.technicalTeam': {
    required: true
  }
}