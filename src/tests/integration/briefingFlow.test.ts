import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createWebHistory } from 'vue-router'
import BriefingFlow from '@/views/BriefingFlow.vue'
import StepBasicInfo from '@/components/briefing/steps/StepBasicInfo.vue'
import type { BriefingFormData } from '@/types/briefing'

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

// Mock router
const mockRouter = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/briefing/:serviceType/step/:stepNumber',
      name: 'BriefingStep',
      component: BriefingFlow
    }
  ]
})

describe('Briefing Flow Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  describe('Form Data Flow', () => {
    it('should initialize with empty form data', async () => {
      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      await wrapper.vm.$nextTick()

      // Check that form data is initialized
      expect(wrapper.vm.formData).toBeDefined()
      expect(wrapper.vm.formData.personalInfo.fullName).toBe('')
      expect(wrapper.vm.formData.personalInfo.email).toBe('')
    })

    it('should update form data when step component emits changes', async () => {
      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      const updateData: Partial<BriefingFormData> = {
        personalInfo: {
          fullName: 'John Doe',
          email: 'john@example.com',
          phone: '555-123-4567',
          company: 'Acme Corp',
          jobTitle: 'CEO'
        }
      }

      // Simulate form data update
      await wrapper.vm.updateFormData(updateData)

      expect(wrapper.vm.formData.personalInfo.fullName).toBe('John Doe')
      expect(wrapper.vm.formData.personalInfo.email).toBe('john@example.com')
    })

    it('should validate form data before proceeding to next step', async () => {
      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      // Try to proceed without filling required fields
      await wrapper.vm.nextStep()

      // Should have validation errors
      expect(wrapper.vm.validationErrors.length).toBeGreaterThan(0)
      expect(wrapper.vm.currentStep).toBe(1) // Should not advance
    })

    it('should advance to next step when validation passes', async () => {
      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      // Fill required fields
      const validData: Partial<BriefingFormData> = {
        personalInfo: {
          fullName: 'John Doe',
          email: 'john@example.com',
          phone: '555-123-4567',
          company: 'Acme Corp',
          jobTitle: 'CEO'
        }
      }

      await wrapper.vm.updateFormData(validData)
      await wrapper.vm.nextStep()

      expect(wrapper.vm.currentStep).toBe(2)
    })
  })

  describe('Auto-save Integration', () => {
    it('should auto-save form data periodically', async () => {
      vi.useFakeTimers()

      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      // Update form data
      const updateData: Partial<BriefingFormData> = {
        personalInfo: {
          fullName: 'John Doe',
          email: 'john@example.com',
          phone: '',
          company: 'Acme Corp',
          jobTitle: 'CEO'
        }
      }

      await wrapper.vm.updateFormData(updateData)

      // Fast-forward time to trigger auto-save
      vi.advanceTimersByTime(30000)

      expect(localStorageMock.setItem).toHaveBeenCalled()

      vi.useRealTimers()
    })

    it('should restore form data from auto-save', async () => {
      const savedData = {
        personalInfo: {
          fullName: 'Jane Doe',
          email: 'jane@example.com',
          phone: '555-987-6543',
          company: 'Tech Corp',
          jobTitle: 'CTO'
        },
        companyInfo: {
          industry: 'technology',
          employeeCount: '11-50',
          revenueRange: '1m-10m',
          techStack: ['aws', 'react']
        },
        solutionNeeds: {
          challenges: ['challenge1'],
          outcomes: [],
          timeline: '3-6-months',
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

      localStorageMock.getItem.mockReturnValue(JSON.stringify(savedData))

      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      await wrapper.vm.loadFormData()

      expect(wrapper.vm.formData.personalInfo.fullName).toBe('Jane Doe')
      expect(wrapper.vm.formData.personalInfo.email).toBe('jane@example.com')
    })
  })

  describe('Validation Integration', () => {
    it('should show validation errors in real-time', async () => {
      const wrapper = mount(StepBasicInfo, {
        props: {
          formData: {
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
          },
          serviceType: 'ai-automations',
          validationErrors: []
        }
      })

      // Find email input and enter invalid email
      const emailInput = wrapper.find('input[type="email"]')
      await emailInput.setValue('invalid-email')
      await emailInput.trigger('blur')

      // Should emit validation change with errors
      expect(wrapper.emitted('validation-change')).toBeTruthy()
    })

    it('should prevent form submission with validation errors', async () => {
      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      // Set invalid data
      const invalidData: Partial<BriefingFormData> = {
        personalInfo: {
          fullName: '', // Required field empty
          email: 'invalid-email', // Invalid format
          phone: '',
          company: '',
          jobTitle: ''
        }
      }

      await wrapper.vm.updateFormData(invalidData)
      await wrapper.vm.nextStep()

      // Should not advance due to validation errors
      expect(wrapper.vm.currentStep).toBe(1)
      expect(wrapper.vm.validationErrors.length).toBeGreaterThan(0)
    })
  })

  describe('Service Configuration Integration', () => {
    it('should load correct service configuration', async () => {
      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-data-analysis'
        }
      })

      await wrapper.vm.$nextTick()

      expect(wrapper.vm.serviceConfig.displayName.value).toBe('AI Data Analysis')
      expect(wrapper.vm.serviceConfig.challenges.value.length).toBeGreaterThan(0)
    })

    it('should show service-specific content', async () => {
      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'web3-solutions'
        }
      })

      await wrapper.vm.$nextTick()

      expect(wrapper.vm.serviceConfig.displayName.value).toBe('Web3 Solutions')
      expect(wrapper.vm.serviceConfig.icon.value).toBe('🔗')
    })
  })

  describe('Navigation Integration', () => {
    it('should handle back navigation correctly', async () => {
      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      // Advance to step 2
      wrapper.vm.currentStep = 2

      // Go back
      await wrapper.vm.previousStep()

      expect(wrapper.vm.currentStep).toBe(1)
    })

    it('should handle forward navigation with validation', async () => {
      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      // Fill valid data for step 1
      const validData: Partial<BriefingFormData> = {
        personalInfo: {
          fullName: 'John Doe',
          email: 'john@example.com',
          phone: '555-123-4567',
          company: 'Acme Corp',
          jobTitle: 'CEO'
        }
      }

      await wrapper.vm.updateFormData(validData)
      await wrapper.vm.nextStep()

      expect(wrapper.vm.currentStep).toBe(2)
    })
  })

  describe('Error Handling Integration', () => {
    it('should handle localStorage errors gracefully', async () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error('Storage quota exceeded')
      })

      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      // Should not throw error
      await wrapper.vm.saveFormData()

      // Should still function normally
      expect(wrapper.vm.formData).toBeDefined()
    })

    it('should handle corrupted saved data', async () => {
      localStorageMock.getItem.mockReturnValue('invalid-json-data')

      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      // Should not throw error and initialize with default data
      await wrapper.vm.loadFormData()

      expect(wrapper.vm.formData.personalInfo.fullName).toBe('')
    })
  })

  describe('Responsive Integration', () => {
    it('should adapt to mobile viewport', async () => {
      // Mock mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375
      })

      const wrapper = mount(BriefingFlow, {
        global: {
          plugins: [mockRouter]
        },
        props: {
          serviceType: 'ai-automations'
        }
      })

      await wrapper.vm.$nextTick()

      // Should have mobile-specific classes or behavior
      expect(wrapper.classes()).toContain('briefing-flow')
    })
  })
})