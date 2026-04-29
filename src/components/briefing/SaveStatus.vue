<template>
  <div class="save-status" :class="statusClass">
    <div class="status-content">
      <div class="status-icon">
        <div v-if="isAutoSaving" class="saving-spinner"></div>
        <div v-else-if="saveError" class="error-icon">⚠️</div>
        <div v-else class="success-icon">✓</div>
      </div>
      
      <div class="status-text">
        <span class="status-message">{{ statusMessage }}</span>
        <button
          v-if="saveError"
          type="button"
          class="retry-button"
          @click="retrySave"
          :disabled="isRetrying"
        >
          {{ isRetrying ? 'Retrying...' : 'Retry' }}
        </button>
      </div>
    </div>
    
    <!-- Manual save button -->
    <button
      v-if="showManualSave"
      type="button"
      class="manual-save-button"
      @click="manualSave"
      :disabled="isAutoSaving || isRetrying"
      title="Save now"
    >
      <span class="save-icon">💾</span>
      Save
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  isAutoSaving: boolean
  lastSaveTime: Date | null
  saveError: string | null
  hasUnsavedChanges: boolean
  showManualSave?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showManualSave: true
})

const emit = defineEmits<{
  'manual-save': []
  'retry-save': []
}>()

const isRetrying = ref(false)

const statusClass = computed(() => {
  if (props.isAutoSaving || isRetrying.value) return 'saving'
  if (props.saveError) return 'error'
  if (props.hasUnsavedChanges) return 'unsaved'
  return 'saved'
})

const statusMessage = computed(() => {
  if (isRetrying.value) return 'Retrying save...'
  if (props.isAutoSaving) return 'Saving...'
  if (props.saveError) return `Save failed: ${props.saveError}`
  
  if (props.lastSaveTime) {
    const timeDiff = Date.now() - props.lastSaveTime.getTime()
    
    if (timeDiff < 30000) { // Less than 30 seconds
      return 'Saved just now'
    } else if (timeDiff < 60000) { // Less than 1 minute
      return 'Saved less than a minute ago'
    } else if (timeDiff < 3600000) { // Less than 1 hour
      const minutes = Math.floor(timeDiff / 60000)
      return `Saved ${minutes} minute${minutes > 1 ? 's' : ''} ago`
    } else {
      return `Saved at ${props.lastSaveTime.toLocaleTimeString()}`
    }
  }
  
  if (props.hasUnsavedChanges) return 'Unsaved changes'
  return 'All changes saved'
})

const manualSave = () => {
  emit('manual-save')
}

const retrySave = async () => {
  isRetrying.value = true
  try {
    emit('retry-save')
    // Wait a bit to show the retrying state
    await new Promise(resolve => setTimeout(resolve, 1000))
  } finally {
    isRetrying.value = false
  }
}
</script>

<style scoped>
.save-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}

.save-status.saved {
  background: #f0fdf4;
  border-color: #bbf7d0;
  color: #166534;
}

.save-status.saving {
  background: #fef3c7;
  border-color: #fcd34d;
  color: #92400e;
}

.save-status.error {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #991b1b;
}

.save-status.unsaved {
  background: #eff6ff;
  border-color: #bfdbfe;
  color: #1e40af;
}

.status-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex: 1;
}

.status-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.saving-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(146, 64, 14, 0.3);
  border-top: 2px solid #92400e;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.error-icon {
  font-size: 16px;
}

.success-icon {
  width: 16px;
  height: 16px;
  background: #16a34a;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}

.status-text {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
}

.status-message {
  font-weight: 500;
}

.retry-button {
  background: none;
  border: 1px solid currentColor;
  color: inherit;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.retry-button:hover:not(:disabled) {
  background: currentColor;
  color: white;
}

.retry-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.manual-save-button {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 0.75rem;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.manual-save-button:hover:not(:disabled) {
  background: #f9fafb;
  border-color: #9ca3af;
  color: #374151;
}

.manual-save-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.save-icon {
  font-size: 14px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .save-status {
    padding: 0.5rem 0.75rem;
    font-size: 0.8rem;
  }
  
  .status-content {
    gap: 0.375rem;
  }
  
  .manual-save-button {
    padding: 0.375rem 0.5rem;
    font-size: 0.75rem;
  }
  
  .retry-button {
    padding: 0.2rem 0.4rem;
    font-size: 0.7rem;
  }
}
</style>