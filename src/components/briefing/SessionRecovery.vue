<template>
  <div v-if="showRecoveryDialog" class="session-recovery-overlay">
    <div class="recovery-dialog" role="dialog" aria-labelledby="recovery-title" aria-modal="true">
      <div class="recovery-header">
        <div class="recovery-icon">💾</div>
        <h3 id="recovery-title" class="recovery-title">Resume Previous Session?</h3>
      </div>
      
      <div class="recovery-content">
        <p class="recovery-message">
          We found a previous {{ serviceDisplayName }} briefing session that you started but didn't complete.
        </p>
        
        <div class="session-details">
          <div class="detail-item">
            <span class="detail-label">Last saved:</span>
            <span class="detail-value">{{ formatDate(session.lastSaved) }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Progress:</span>
            <span class="detail-value">Step {{ session.currentStep }} of 4</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Service:</span>
            <span class="detail-value">{{ serviceDisplayName }}</span>
          </div>
        </div>

        <div class="progress-preview">
          <div class="progress-bar">
            <div 
              class="progress-fill"
              :style="{ width: `${(session.currentStep / 4) * 100}%` }"
            ></div>
          </div>
          <span class="progress-text">{{ Math.round((session.currentStep / 4) * 100) }}% complete</span>
        </div>

        <div class="form-preview">
          <h4 class="preview-title">What you've entered so far:</h4>
          <div class="preview-items">
            <div v-if="session.formData.personalInfo.fullName" class="preview-item">
              <span class="preview-label">Name:</span>
              <span class="preview-value">{{ session.formData.personalInfo.fullName }}</span>
            </div>
            <div v-if="session.formData.personalInfo.company" class="preview-item">
              <span class="preview-label">Company:</span>
              <span class="preview-value">{{ session.formData.personalInfo.company }}</span>
            </div>
            <div v-if="session.formData.companyInfo.industry" class="preview-item">
              <span class="preview-label">Industry:</span>
              <span class="preview-value">{{ getIndustryLabel(session.formData.companyInfo.industry) }}</span>
            </div>
            <div v-if="session.formData.solutionNeeds.challenges.length > 0" class="preview-item">
              <span class="preview-label">Challenges:</span>
              <span class="preview-value">{{ session.formData.solutionNeeds.challenges.length }} selected</span>
            </div>
          </div>
        </div>
      </div>

      <div class="recovery-actions">
        <button
          type="button"
          class="btn btn-secondary"
          @click="startFresh"
        >
          Start Fresh
        </button>
        <button
          type="button"
          class="btn btn-primary"
          @click="restoreSession"
          :disabled="isLoading"
        >
          <span v-if="isLoading" class="loading-spinner"></span>
          {{ isLoading ? 'Restoring...' : 'Continue Session' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import type { SavedSession, ServiceType } from '@/types/briefing'

interface Props {
  session: SavedSession
  serviceType: ServiceType
  show: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'restore-session': [session: SavedSession]
  'start-fresh': []
  'close': []
}>()

const isLoading = ref(false)

const showRecoveryDialog = computed(() => props.show && props.session)

const serviceDisplayName = computed(() => {
  const serviceNames: Record<ServiceType, string> = {
    'ai-automations': 'AI Automations',
    'ai-data-analysis': 'AI Data Analysis',
    'ai-conversational-agents': 'AI Conversational Agents',
    'ai-agents': 'AI Agents',
    'ai-operations-optimizations': 'AI Operations Optimizations',
    'web3-solutions': 'Web3 Solutions'
  }
  return serviceNames[props.serviceType] || 'AI Solution'
})

const formatDate = (dateString: string | Date): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffHours / 24)

  if (diffHours < 1) {
    const diffMinutes = Math.floor(diffMs / (1000 * 60))
    return `${diffMinutes} minute${diffMinutes !== 1 ? 's' : ''} ago`
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`
  } else if (diffDays < 7) {
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`
  } else {
    return date.toLocaleDateString()
  }
}

const getIndustryLabel = (industryValue: string): string => {
  const industryLabels: Record<string, string> = {
    'technology': 'Technology & Software',
    'healthcare': 'Healthcare & Life Sciences',
    'finance': 'Financial Services',
    'retail': 'Retail & E-commerce',
    'manufacturing': 'Manufacturing',
    'education': 'Education',
    'real-estate': 'Real Estate',
    'logistics': 'Logistics & Transportation',
    'energy': 'Energy & Utilities',
    'media': 'Media & Entertainment',
    'consulting': 'Consulting & Professional Services',
    'government': 'Government & Public Sector',
    'nonprofit': 'Non-profit',
    'other': 'Other'
  }
  return industryLabels[industryValue] || industryValue
}

const restoreSession = async () => {
  isLoading.value = true
  try {
    emit('restore-session', props.session)
  } finally {
    isLoading.value = false
  }
}

const startFresh = () => {
  emit('start-fresh')
}

// Handle escape key
const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    emit('close')
  }
}

// Add event listener when dialog is shown
watch(() => props.show, (show) => {
  if (show) {
    document.addEventListener('keydown', handleKeydown)
    // Focus the dialog
    nextTick(() => {
      const dialog = document.querySelector('.recovery-dialog') as HTMLElement
      if (dialog) {
        dialog.focus()
      }
    })
  } else {
    document.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<style scoped>
.session-recovery-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.recovery-dialog {
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  outline: none;
}

.recovery-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 2rem 2rem 1rem 2rem;
  border-bottom: 1px solid #e5e7eb;
}

.recovery-icon {
  font-size: 2rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  flex-shrink: 0;
}

.recovery-title {
  font-family: var(--font-family-primary, 'Agrandir Grand', sans-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.recovery-content {
  padding: 2rem;
}

.recovery-message {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 1rem;
  color: #6b7280;
  margin: 0 0 1.5rem 0;
  line-height: 1.6;
}

.session-details {
  background: #f8fafc;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1.5rem;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e2e8f0;
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-label {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  color: #6b7280;
}

.detail-value {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  color: #1f2937;
}

.progress-preview {
  margin-bottom: 1.5rem;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-text {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  color: #6b7280;
}

.form-preview {
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 8px;
  padding: 1rem;
}

.preview-title {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  color: #0c4a6e;
  margin: 0 0 0.75rem 0;
}

.preview-items {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.preview-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.preview-label {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.8rem;
  color: #0369a1;
  font-weight: 500;
}

.preview-value {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.8rem;
  color: #0c4a6e;
  font-weight: 600;
}

.recovery-actions {
  display: flex;
  gap: 1rem;
  padding: 1.5rem 2rem 2rem 2rem;
  border-top: 1px solid #e5e7eb;
}

.btn {
  flex: 1;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-secondary {
  background: #f3f4f6;
  color: #6b7280;
  border: 1px solid #d1d5db;
}

.btn-secondary:hover:not(:disabled) {
  background: #e5e7eb;
  color: #4b5563;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .session-recovery-overlay {
    padding: 0.5rem;
  }
  
  .recovery-header {
    padding: 1.5rem 1.5rem 1rem 1.5rem;
    flex-direction: column;
    text-align: center;
    gap: 0.75rem;
  }
  
  .recovery-icon {
    width: 40px;
    height: 40px;
    font-size: 1.5rem;
  }
  
  .recovery-title {
    font-size: 1.25rem;
  }
  
  .recovery-content {
    padding: 1.5rem;
  }
  
  .recovery-actions {
    flex-direction: column;
    padding: 1rem 1.5rem 1.5rem 1.5rem;
  }
  
  .detail-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
  
  .preview-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
}
</style>