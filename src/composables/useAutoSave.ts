import { ref, computed, watch, onMounted, onUnmounted, type Ref } from 'vue'
import type { BriefingFormData, ServiceType } from '@/types/briefing'

export interface AutoSaveOptions {
  interval?: number // Auto-save interval in milliseconds
  storagePrefix?: string // Prefix for localStorage keys
  maxSessions?: number // Maximum number of sessions to keep
  sessionTimeout?: number // Session timeout in milliseconds
}

export interface SavedSession {
  id: string
  serviceType: ServiceType
  formData: BriefingFormData
  lastSaved: Date
  currentStep: number
  isCompleted: boolean
  expiresAt: Date
}

export function useAutoSave(
  formData: Ref<BriefingFormData>,
  serviceType: Ref<ServiceType>,
  currentStep: Ref<number>,
  options: AutoSaveOptions = {}
) {
  const {
    interval = 30000, // 30 seconds
    storagePrefix = 'skylos-briefing',
    maxSessions = 5,
    sessionTimeout = 7 * 24 * 60 * 60 * 1000 // 7 days
  } = options

  // State
  const isAutoSaving = ref(false)
  const lastSaveTime = ref<Date | null>(null)
  const saveError = ref<string | null>(null)
  const hasUnsavedChanges = ref(false)
  const sessionId = ref<string>('')

  // Auto-save interval reference
  let autoSaveInterval: NodeJS.Timeout | null = null
  let lastFormDataSnapshot = ''

  // Generate unique session ID
  const generateSessionId = (): string => {
    return `${serviceType.value}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  // Get storage key for current session
  const getStorageKey = (sessionIdOverride?: string): string => {
    const id = sessionIdOverride || sessionId.value
    return `${storagePrefix}-${id}`
  }

  // Get sessions list key
  const getSessionsListKey = (): string => {
    return `${storagePrefix}-sessions`
  }

  // Serialize form data for comparison
  const serializeFormData = (data: BriefingFormData): string => {
    try {
      return JSON.stringify(data, null, 0)
    } catch (error) {
      console.warn('Failed to serialize form data:', error)
      return ''
    }
  }

  // Check if form data has changed
  const hasDataChanged = computed(() => {
    const currentSnapshot = serializeFormData(formData.value)
    return currentSnapshot !== lastFormDataSnapshot
  })

  // Save current session
  const saveSession = async (force = false): Promise<boolean> => {
    if (isAutoSaving.value && !force) return false

    try {
      isAutoSaving.value = true
      saveError.value = null

      // Check if data has actually changed
      if (!force && !hasDataChanged.value) {
        return true
      }

      const session: SavedSession = {
        id: sessionId.value,
        serviceType: serviceType.value,
        formData: { ...formData.value },
        lastSaved: new Date(),
        currentStep: currentStep.value,
        isCompleted: false,
        expiresAt: new Date(Date.now() + sessionTimeout)
      }

      // Save individual session
      localStorage.setItem(getStorageKey(), JSON.stringify(session))

      // Update sessions list
      await updateSessionsList(session)

      // Update tracking variables
      lastFormDataSnapshot = serializeFormData(formData.value)
      lastSaveTime.value = new Date()
      hasUnsavedChanges.value = false

      return true
    } catch (error) {
      console.error('Failed to save session:', error)
      saveError.value = error instanceof Error ? error.message : 'Failed to save session'
      return false
    } finally {
      isAutoSaving.value = false
    }
  }

  // Update the sessions list
  const updateSessionsList = async (session: SavedSession): Promise<void> => {
    try {
      const sessionsListKey = getSessionsListKey()
      const existingSessions = getSessionsList()

      // Remove expired sessions and current session if it exists
      const validSessions = existingSessions
        .filter(s => s.expiresAt > new Date() && s.id !== session.id)
        .slice(0, maxSessions - 1) // Keep room for current session

      // Add current session at the beginning
      const updatedSessions = [session, ...validSessions]

      localStorage.setItem(sessionsListKey, JSON.stringify(updatedSessions))
    } catch (error) {
      console.warn('Failed to update sessions list:', error)
    }
  }

  // Get all saved sessions
  const getSessionsList = (): SavedSession[] => {
    try {
      const sessionsListKey = getSessionsListKey()
      const sessionsData = localStorage.getItem(sessionsListKey)
      
      if (!sessionsData) return []

      const sessions = JSON.parse(sessionsData) as SavedSession[]
      
      // Filter out expired sessions
      const validSessions = sessions.filter(session => {
        const expiresAt = new Date(session.expiresAt)
        return expiresAt > new Date()
      })

      // Update storage if we filtered out expired sessions
      if (validSessions.length !== sessions.length) {
        localStorage.setItem(sessionsListKey, JSON.stringify(validSessions))
      }

      return validSessions
    } catch (error) {
      console.warn('Failed to get sessions list:', error)
      return []
    }
  }

  // Load session by ID
  const loadSession = async (sessionIdToLoad: string): Promise<SavedSession | null> => {
    try {
      const storageKey = getStorageKey(sessionIdToLoad)
      const sessionData = localStorage.getItem(storageKey)
      
      if (!sessionData) return null

      const session = JSON.parse(sessionData) as SavedSession
      
      // Check if session is expired
      if (new Date(session.expiresAt) <= new Date()) {
        await deleteSession(sessionIdToLoad)
        return null
      }

      return session
    } catch (error) {
      console.error('Failed to load session:', error)
      return null
    }
  }

  // Load the most recent session for current service type
  const loadMostRecentSession = async (): Promise<SavedSession | null> => {
    const sessions = getSessionsList()
    const serviceTypeSessions = sessions
      .filter(s => s.serviceType === serviceType.value)
      .sort((a, b) => new Date(b.lastSaved).getTime() - new Date(a.lastSaved).getTime())

    return serviceTypeSessions.length > 0 ? serviceTypeSessions[0] : null
  }

  // Delete session
  const deleteSession = async (sessionIdToDelete: string): Promise<void> => {
    try {
      // Remove individual session
      const storageKey = getStorageKey(sessionIdToDelete)
      localStorage.removeItem(storageKey)

      // Update sessions list
      const sessions = getSessionsList()
      const updatedSessions = sessions.filter(s => s.id !== sessionIdToDelete)
      localStorage.setItem(getSessionsListKey(), JSON.stringify(updatedSessions))
    } catch (error) {
      console.warn('Failed to delete session:', error)
    }
  }

  // Mark session as completed
  const markSessionCompleted = async (): Promise<void> => {
    try {
      const session = await loadSession(sessionId.value)
      if (session) {
        session.isCompleted = true
        session.lastSaved = new Date()
        localStorage.setItem(getStorageKey(), JSON.stringify(session))
        await updateSessionsList(session)
      }
    } catch (error) {
      console.warn('Failed to mark session as completed:', error)
    }
  }

  // Clean up old and completed sessions
  const cleanupSessions = async (): Promise<void> => {
    try {
      const sessions = getSessionsList()
      const now = new Date()
      const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

      // Remove expired sessions and old completed sessions
      const sessionsToKeep = sessions.filter(session => {
        const expiresAt = new Date(session.expiresAt)
        const lastSaved = new Date(session.lastSaved)
        
        // Keep if not expired
        if (expiresAt > now) return true
        
        // Keep recent completed sessions (within 1 week)
        if (session.isCompleted && lastSaved > oneWeekAgo) return true
        
        return false
      })

      // Delete removed sessions from individual storage
      const removedSessions = sessions.filter(s => !sessionsToKeep.includes(s))
      for (const session of removedSessions) {
        localStorage.removeItem(getStorageKey(session.id))
      }

      // Update sessions list
      localStorage.setItem(getSessionsListKey(), JSON.stringify(sessionsToKeep))
    } catch (error) {
      console.warn('Failed to cleanup sessions:', error)
    }
  }

  // Initialize session
  const initializeSession = async (): Promise<void> => {
    // Generate new session ID if not exists
    if (!sessionId.value) {
      sessionId.value = generateSessionId()
    }

    // Try to load existing session for this service type
    const existingSession = await loadMostRecentSession()
    
    if (existingSession && !existingSession.isCompleted) {
      // Ask user if they want to restore the session
      const shouldRestore = await showRestoreDialog(existingSession)
      
      if (shouldRestore) {
        // Restore the session
        sessionId.value = existingSession.id
        Object.assign(formData.value, existingSession.formData)
        currentStep.value = existingSession.currentStep
        lastFormDataSnapshot = serializeFormData(formData.value)
        lastSaveTime.value = new Date(existingSession.lastSaved)
      }
    }

    // Clean up old sessions
    await cleanupSessions()

    // Initial save
    await saveSession(true)
  }

  // Show restore dialog (can be customized)
  const showRestoreDialog = async (session: SavedSession): Promise<boolean> => {
    const lastSaved = new Date(session.lastSaved).toLocaleString()
    const message = `We found a previous ${session.serviceType} briefing session from ${lastSaved}. Would you like to continue where you left off?`
    
    return confirm(message)
  }

  // Start auto-save
  const startAutoSave = (): void => {
    if (autoSaveInterval) return

    autoSaveInterval = setInterval(async () => {
      if (hasDataChanged.value) {
        await saveSession()
      }
    }, interval)
  }

  // Stop auto-save
  const stopAutoSave = (): void => {
    if (autoSaveInterval) {
      clearInterval(autoSaveInterval)
      autoSaveInterval = null
    }
  }

  // Manual save
  const manualSave = async (): Promise<boolean> => {
    return await saveSession(true)
  }

  // Get save status message
  const saveStatusMessage = computed(() => {
    if (isAutoSaving.value) return 'Saving...'
    if (saveError.value) return `Save failed: ${saveError.value}`
    if (lastSaveTime.value) {
      const timeDiff = Date.now() - lastSaveTime.value.getTime()
      if (timeDiff < 60000) return 'Saved just now'
      if (timeDiff < 3600000) return `Saved ${Math.floor(timeDiff / 60000)} minutes ago`
      return `Saved at ${lastSaveTime.value.toLocaleTimeString()}`
    }
    return 'Not saved yet'
  })

  // Watch for form data changes
  watch(
    () => formData.value,
    () => {
      hasUnsavedChanges.value = hasDataChanged.value
    },
    { deep: true }
  )

  // Lifecycle hooks
  onMounted(async () => {
    await initializeSession()
    startAutoSave()

    // Save before page unload
    window.addEventListener('beforeunload', (event) => {
      if (hasUnsavedChanges.value) {
        saveSession(true)
        event.preventDefault()
        event.returnValue = 'You have unsaved changes. Are you sure you want to leave?'
      }
    })
  })

  onUnmounted(() => {
    stopAutoSave()
    
    // Final save on unmount
    if (hasUnsavedChanges.value) {
      saveSession(true)
    }
  })

  return {
    // State
    isAutoSaving: computed(() => isAutoSaving.value),
    lastSaveTime: computed(() => lastSaveTime.value),
    saveError: computed(() => saveError.value),
    hasUnsavedChanges: computed(() => hasUnsavedChanges.value),
    sessionId: computed(() => sessionId.value),
    saveStatusMessage,

    // Methods
    saveSession: manualSave,
    loadSession,
    loadMostRecentSession,
    deleteSession,
    markSessionCompleted,
    cleanupSessions,
    getSessionsList,
    startAutoSave,
    stopAutoSave
  }
}