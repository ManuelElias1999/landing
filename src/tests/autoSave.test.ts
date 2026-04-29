import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { ref } from 'vue'
import { useAutoSave } from '@/composables/useAutoSave'
import type { BriefingFormData, ServiceType, SavedSession } from '@/types/briefing'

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

// Mock confirm dialog
Object.defineProperty(window, 'confirm', {
  value: vi.fn(() => true)
})

describe('useAutoSave', () => {
  let mockFormData: Ref<BriefingFormData>
  let mockServiceType: Ref<ServiceType>
  let mockCurrentStep: Ref<number>

  beforeEach(() => {
    vi.clearAllMocks()
    
    mockFormData = ref({
      personalInfo: {
        fullName: 'John Doe',
        email: 'john@example.com',
        phone: '(555) 123-4567',
        company: 'Acme Corp',
        jobTitle: 'CEO'
      },
      companyInfo: {
        industry: 'technology',
        employeeCount: '11-50',
        revenueRange: '1m-10m',
        techStack: ['aws', 'react']
      },
      solutionNeeds: {
        challenges: ['challenge1'],
        outcomes: [{ outcome: 'outcome1', priority: 1 }],
        timeline: '3-6-months',
        budgetRange: '50k-100k'
      },
      currentUsage: {
        existingTools: 'Some tools',
        previousAttempts: 'no' as any,
        attemptDetails: '',
        technicalTeam: 'full-team'
      },
      metadata: {
        serviceType: 'ai-automations',
        startedAt: new Date(),
        source: 'website'
      }
    })

    mockServiceType = ref('ai-automations')
    mockCurrentStep = ref(1)
  })

  afterEach(() => {
    vi.clearAllTimers()
  })

  describe('initialization', () => {
    it('should initialize with default options', () => {
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      expect(autoSave.sessionId.value).toBeTruthy()
      expect(autoSave.isAutoSaving.value).toBe(false)
      expect(autoSave.hasUnsavedChanges.value).toBe(false)
    })

    it('should generate unique session IDs', () => {
      const autoSave1 = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      const autoSave2 = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      expect(autoSave1.sessionId.value).not.toBe(autoSave2.sessionId.value)
    })
  })

  describe('session saving', () => {
    it('should save session to localStorage', async () => {
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      const result = await autoSave.saveSession()
      
      expect(result).toBe(true)
      expect(localStorageMock.setItem).toHaveBeenCalled()
    })

    it('should handle save errors gracefully', async () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error('Storage quota exceeded')
      })
      
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      const result = await autoSave.saveSession()
      
      expect(result).toBe(false)
      expect(autoSave.saveError.value).toContain('Storage quota exceeded')
    })

    it('should update last save time after successful save', async () => {
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      await autoSave.saveSession()
      
      expect(autoSave.lastSaveTime.value).toBeInstanceOf(Date)
    })
  })

  describe('session loading', () => {
    it('should load existing session', async () => {
      const mockSession: SavedSession = {
        id: 'test-session',
        serviceType: 'ai-automations',
        formData: mockFormData.value,
        lastSaved: new Date(),
        currentStep: 2,
        isCompleted: false,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
      }

      localStorageMock.getItem.mockReturnValue(JSON.stringify(mockSession))
      
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      const loadedSession = await autoSave.loadSession('test-session')
      
      expect(loadedSession).toEqual(mockSession)
    })

    it('should return null for non-existent session', async () => {
      localStorageMock.getItem.mockReturnValue(null)
      
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      const loadedSession = await autoSave.loadSession('non-existent')
      
      expect(loadedSession).toBeNull()
    })

    it('should delete expired sessions', async () => {
      const expiredSession: SavedSession = {
        id: 'expired-session',
        serviceType: 'ai-automations',
        formData: mockFormData.value,
        lastSaved: new Date(),
        currentStep: 1,
        isCompleted: false,
        expiresAt: new Date(Date.now() - 24 * 60 * 60 * 1000) // Expired
      }

      localStorageMock.getItem.mockReturnValue(JSON.stringify(expiredSession))
      
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      const loadedSession = await autoSave.loadSession('expired-session')
      
      expect(loadedSession).toBeNull()
      expect(localStorageMock.removeItem).toHaveBeenCalled()
    })
  })

  describe('sessions list management', () => {
    it('should maintain sessions list', () => {
      const sessions: SavedSession[] = [
        {
          id: 'session1',
          serviceType: 'ai-automations',
          formData: mockFormData.value,
          lastSaved: new Date(),
          currentStep: 1,
          isCompleted: false,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
        }
      ]

      localStorageMock.getItem.mockReturnValue(JSON.stringify(sessions))
      
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      const sessionsList = autoSave.getSessionsList()
      
      expect(sessionsList).toHaveLength(1)
      expect(sessionsList[0].id).toBe('session1')
    })

    it('should filter out expired sessions from list', () => {
      const sessions: SavedSession[] = [
        {
          id: 'valid-session',
          serviceType: 'ai-automations',
          formData: mockFormData.value,
          lastSaved: new Date(),
          currentStep: 1,
          isCompleted: false,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
        },
        {
          id: 'expired-session',
          serviceType: 'ai-automations',
          formData: mockFormData.value,
          lastSaved: new Date(),
          currentStep: 1,
          isCompleted: false,
          expiresAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
        }
      ]

      localStorageMock.getItem.mockReturnValue(JSON.stringify(sessions))
      
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      const sessionsList = autoSave.getSessionsList()
      
      expect(sessionsList).toHaveLength(1)
      expect(sessionsList[0].id).toBe('valid-session')
    })
  })

  describe('session deletion', () => {
    it('should delete session and update list', async () => {
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      await autoSave.deleteSession('test-session')
      
      expect(localStorageMock.removeItem).toHaveBeenCalled()
    })
  })

  describe('session cleanup', () => {
    it('should clean up old and completed sessions', async () => {
      const oldDate = new Date(Date.now() - 8 * 24 * 60 * 60 * 1000) // 8 days ago
      const sessions: SavedSession[] = [
        {
          id: 'recent-session',
          serviceType: 'ai-automations',
          formData: mockFormData.value,
          lastSaved: new Date(),
          currentStep: 1,
          isCompleted: false,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
        },
        {
          id: 'old-completed-session',
          serviceType: 'ai-automations',
          formData: mockFormData.value,
          lastSaved: oldDate,
          currentStep: 4,
          isCompleted: true,
          expiresAt: oldDate
        }
      ]

      localStorageMock.getItem.mockReturnValue(JSON.stringify(sessions))
      
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      await autoSave.cleanupSessions()
      
      // Should keep recent session, remove old completed session
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        expect.stringContaining('sessions'),
        expect.stringContaining('recent-session')
      )
    })
  })

  describe('auto-save functionality', () => {
    it('should start and stop auto-save', () => {
      vi.useFakeTimers()
      
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep, {
        interval: 1000 // 1 second for testing
      })
      
      autoSave.startAutoSave()
      
      // Fast-forward time
      vi.advanceTimersByTime(1000)
      
      expect(localStorageMock.setItem).toHaveBeenCalled()
      
      autoSave.stopAutoSave()
      
      vi.useRealTimers()
    })

    it('should only save when data has changed', async () => {
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      // First save
      await autoSave.saveSession()
      expect(localStorageMock.setItem).toHaveBeenCalledTimes(2) // Session + sessions list
      
      // Second save without changes
      localStorageMock.setItem.mockClear()
      await autoSave.saveSession()
      expect(localStorageMock.setItem).toHaveBeenCalledTimes(0)
      
      // Save with changes
      mockFormData.value.personalInfo.fullName = 'Jane Doe'
      await autoSave.saveSession()
      expect(localStorageMock.setItem).toHaveBeenCalled()
    })
  })

  describe('save status messages', () => {
    it('should provide appropriate status messages', async () => {
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      // Initial state
      expect(autoSave.saveStatusMessage.value).toBe('Not saved yet')
      
      // After save
      await autoSave.saveSession()
      expect(autoSave.saveStatusMessage.value).toBe('Saved just now')
    })

    it('should show error messages', async () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error('Test error')
      })
      
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      await autoSave.saveSession()
      
      expect(autoSave.saveStatusMessage.value).toContain('Save failed')
    })
  })

  describe('data change detection', () => {
    it('should detect form data changes', async () => {
      const autoSave = useAutoSave(mockFormData, mockServiceType, mockCurrentStep)
      
      // Initial save
      await autoSave.saveSession()
      expect(autoSave.hasUnsavedChanges.value).toBe(false)
      
      // Change data
      mockFormData.value.personalInfo.fullName = 'Jane Doe'
      
      // Should detect changes
      expect(autoSave.hasUnsavedChanges.value).toBe(true)
    })
  })
})