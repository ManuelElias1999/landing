<template>
  <BaseStep
    :title="t('briefing.steps.solutionNeeds.title')"
    :subtitle="t('briefing.steps.solutionNeeds.subtitle')"
    :validation-errors="validationErrors"
  >
    <form class="solution-needs-form" @submit.prevent>
      <!-- Service-specific challenges -->
      <div class="form-section">
        <div class="section-header">
          <h3 class="section-title">Current Challenges</h3>
          <p class="section-description">
            What challenges is your company facing with {{ serviceConfig.displayName.value.toLowerCase() }}?
          </p>
          <p class="section-note">Select all that apply</p>
        </div>
        
        <!-- Common challenges with explanations -->
        <div class="challenges-container">
          <div 
            v-for="challenge in availableChallenges" 
            :key="challenge.id"
            class="challenge-item"
            :class="{ 'selected': isChallengeSelected(challenge.id) }"
          >
            <div class="challenge-content">
              <div class="challenge-header">
                <input
                  :id="`challenge-${challenge.id}`"
                  type="checkbox"
                  :value="challenge.id"
                  :checked="isChallengeSelected(challenge.id)"
                  class="challenge-checkbox"
                  @change="toggleChallenge(challenge.id, challenge.label)"
                />
                <label :for="`challenge-${challenge.id}`" class="challenge-label">
                  {{ challenge.label }}
                </label>
              </div>
              <p class="challenge-description">{{ challenge.description }}</p>
            </div>
          </div>
        </div>

        <!-- Custom challenges input -->
        <div class="custom-challenges">
          <FormField
            v-model="customChallenges"
            type="textarea"
            :label="t('briefing.steps.solutionNeeds.fields.customChallenges.label')"
            :placeholder="t('briefing.steps.solutionNeeds.fields.customChallenges.placeholder')"
            field-name="customChallenges"
            :rows="3"
            help-text="Describe any specific challenges not listed above"
            @blur="validateField('customChallenges')"
          />
        </div>
      </div>

      <!-- Desired outcomes with priority ranking -->
      <div class="form-section">
        <div class="section-header">
          <h3 class="section-title">Desired Outcomes</h3>
          <p class="section-description">
            What outcomes are you hoping to achieve? Rank your top priorities.
          </p>
        </div>

        <div class="outcomes-container">
          <div 
            v-for="(outcome, index) in availableOutcomes" 
            :key="outcome.id"
            class="outcome-item"
            :class="{ 'selected': isOutcomeSelected(outcome.id) }"
          >
            <div class="outcome-content">
              <div class="outcome-header">
                <input
                  :id="`outcome-${outcome.id}`"
                  type="checkbox"
                  :value="outcome.id"
                  :checked="isOutcomeSelected(outcome.id)"
                  class="outcome-checkbox"
                  @change="toggleOutcome(outcome.id, outcome.label)"
                />
                <label :for="`outcome-${outcome.id}`" class="outcome-label">
                  {{ outcome.label }}
                </label>
              </div>
              <p class="outcome-description">{{ outcome.description }}</p>
              
              <!-- Priority selector for selected outcomes -->
              <div v-if="isOutcomeSelected(outcome.id)" class="priority-selector">
                <label class="priority-label">Priority Level:</label>
                <select 
                  :value="getOutcomePriority(outcome.id)"
                  @change="updateOutcomePriority(outcome.id, $event)"
                  class="priority-select"
                >
                  <option value="1">🔥 High Priority</option>
                  <option value="2">⚡ Medium Priority</option>
                  <option value="3">📋 Low Priority</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Timeline selection -->
      <div class="form-section">
        <FormField
          v-model="localFormData.solutionNeeds.timeline"
          type="select"
          :label="t('briefing.steps.solutionNeeds.fields.timeline.label')"
          :placeholder="t('briefing.steps.solutionNeeds.fields.timeline.placeholder')"
          field-name="timeline"
          required
          :options="timelineOptions"
          help-text="This helps us plan the right approach for your project"
          :error-message="getFieldError('timeline')"
          @blur="validateField('timeline')"
        />
      </div>

      <!-- Budget range (optional) -->
      <div class="form-section">
        <FormField
          v-model="localFormData.solutionNeeds.budgetRange"
          type="select"
          :label="t('briefing.steps.solutionNeeds.fields.budgetRange.label')"
          :placeholder="t('briefing.steps.solutionNeeds.fields.budgetRange.placeholder')"
          field-name="budgetRange"
          :options="budgetOptions"
          help-text="This helps us recommend the most appropriate solution scope"
          :error-message="getFieldError('budgetRange')"
          @blur="validateField('budgetRange')"
        />
      </div>

      <!-- Service-specific questions -->
      <div v-if="serviceSpecificQuestions.length > 0" class="form-section">
        <div class="section-header">
          <h3 class="section-title">{{ serviceConfig.displayName.value }} Specific Questions</h3>
          <p class="section-description">
            Help us understand your specific {{ serviceConfig.displayName.value.toLowerCase() }} requirements.
          </p>
        </div>

        <div 
          v-for="question in serviceSpecificQuestions" 
          :key="question.id"
          class="form-row"
        >
          <FormField
            v-model="serviceQuestionAnswers[question.id]"
            :type="question.type"
            :label="question.label"
            :placeholder="question.placeholder"
            :field-name="question.id"
            :options="question.options"
            :error-message="getFieldError(question.id)"
            @blur="validateField(question.id)"
          />
        </div>
      </div>

      <!-- Solution preview -->
      <div v-if="showSolutionPreview" class="solution-preview">
        <div class="preview-card">
          <div class="preview-header">
            <div class="preview-icon" :style="{ color: serviceConfig.color.value }">
              {{ serviceConfig.icon.value }}
            </div>
            <h4 class="preview-title">Solution Preview</h4>
          </div>
          <div class="preview-content">
            <div class="preview-item">
              <strong>Primary Focus:</strong> {{ primaryFocus }}
            </div>
            <div class="preview-item">
              <strong>Key Benefits:</strong> {{ keyBenefits }}
            </div>
            <div class="preview-item">
              <strong>Implementation Approach:</strong> {{ implementationApproach }}
            </div>
          </div>
        </div>
      </div>
    </form>
  </BaseStep>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import BaseStep from './BaseStep.vue'
import FormField from '../FormField.vue'
import { useServiceConfiguration } from '@/composables/useServiceConfiguration'
import { useLanguage } from '@/composables/useLanguage'
import type { BriefingFormData, ValidationError, ServiceType, OutcomePriority } from '@/types/briefing'

interface Props {
  formData: BriefingFormData
  serviceType: ServiceType
  validationErrors?: ValidationError[]
}

const props = withDefaults(defineProps<Props>(), {
  validationErrors: () => []
})

const emit = defineEmits<{
  'update-form-data': [data: Partial<BriefingFormData>]
}>()

// Service configuration
const serviceConfig = useServiceConfiguration(props.serviceType)
const { t } = useLanguage()

// Local form data for two-way binding
const localFormData = ref<BriefingFormData>({ ...props.formData })

// Service-specific question answers
const serviceQuestionAnswers = ref<Record<string, any>>({})

// Additional form fields
const customChallenges = ref('')
const selectedChallenges = ref<string[]>([])

// Computed properties
const stepTitle = computed(() => {
  return `${serviceConfig.displayName.value} Requirements`
})

const stepSubtitle = computed(() => {
  return `Let's dive into your specific ${serviceConfig.displayName.value.toLowerCase()} needs and goals`
})

const availableChallenges = computed(() => {
  return serviceConfig.challenges.value
})

const availableOutcomes = computed(() => {
  return serviceConfig.outcomes.value
})

const serviceSpecificQuestions = computed(() => {
  return serviceConfig.questions.value
})

const timelineOptions = [
  { value: 'immediate', label: 'Immediate (within 1 month)' },
  { value: '1-3-months', label: '1-3 months' },
  { value: '3-6-months', label: '3-6 months' },
  { value: '6-12-months', label: '6-12 months' },
  { value: 'over-12-months', label: 'Over 12 months' },
  { value: 'exploring', label: 'Just exploring options' }
]

const budgetOptions = [
  { value: 'under-10k', label: 'Under $10,000' },
  { value: '10k-50k', label: '$10,000 - $50,000' },
  { value: '50k-100k', label: '$50,000 - $100,000' },
  { value: '100k-250k', label: '$100,000 - $250,000' },
  { value: '250k-500k', label: '$250,000 - $500,000' },
  { value: '500k-1m', label: '$500,000 - $1,000,000' },
  { value: 'over-1m', label: 'Over $1,000,000' },
  { value: 'discuss', label: 'Prefer to discuss' }
]

const fieldErrors = computed(() => {
  const errors: Record<string, string> = {}
  props.validationErrors.forEach(error => {
    errors[error.field] = error.message
  })
  return errors
})

const showSolutionPreview = computed(() => {
  return (localFormData.value.solutionNeeds.challenges.length > 0 || customChallenges.value.length > 0) && 
         localFormData.value.solutionNeeds.timeline
})

const primaryFocus = computed(() => {
  const challenges = localFormData.value.solutionNeeds.challenges
  if (challenges.length === 0) return ''
  
  return challenges[0] || 'Custom solution development'
})

const keyBenefits = computed(() => {
  const outcomes = localFormData.value.solutionNeeds.outcomes
  if (outcomes.length === 0) return 'Improved efficiency and performance'
  
  const topOutcomes = outcomes
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 2)
    .map(o => o.outcome)
  
  return topOutcomes.join(', ')
})

const implementationApproach = computed(() => {
  const timeline = localFormData.value.solutionNeeds.timeline
  const approaches: Record<string, string> = {
    'immediate': 'Rapid deployment with quick wins',
    '1-3-months': 'Phased implementation with pilot program',
    '3-6-months': 'Comprehensive rollout with training',
    '6-12-months': 'Strategic transformation with change management',
    'over-12-months': 'Long-term roadmap with milestone delivery',
    'exploring': 'Discovery phase with proof of concept'
  }
  
  return approaches[timeline] || 'Customized implementation plan'
})

// Methods
const getFieldError = (fieldName: string): string => {
  return fieldErrors.value[fieldName] || ''
}

const validateField = (fieldName: string) => {
  emit('update-form-data', localFormData.value)
}

const isOutcomeSelected = (outcomeId: string): boolean => {
  return localFormData.value.solutionNeeds.outcomes.some(o => o.outcome === outcomeId)
}

const getOutcomePriority = (outcomeId: string): number => {
  const outcome = localFormData.value.solutionNeeds.outcomes.find(o => o.outcome === outcomeId)
  return outcome?.priority || 1
}

const toggleOutcome = (outcomeId: string, outcomeLabel: string) => {
  const outcomes = [...localFormData.value.solutionNeeds.outcomes]
  const existingIndex = outcomes.findIndex(o => o.outcome === outcomeId)
  
  if (existingIndex >= 0) {
    // Remove outcome
    outcomes.splice(existingIndex, 1)
  } else {
    // Add outcome with default priority
    outcomes.push({
      outcome: outcomeLabel,
      priority: 1
    })
  }
  
  localFormData.value.solutionNeeds.outcomes = outcomes
  emit('update-form-data', localFormData.value)
}

const updateOutcomePriority = (outcomeId: string, event: Event) => {
  const target = event.target as HTMLSelectElement
  const priority = parseInt(target.value, 10)
  
  const outcomes = [...localFormData.value.solutionNeeds.outcomes]
  const outcomeIndex = outcomes.findIndex(o => o.outcome === outcomeId)
  
  if (outcomeIndex >= 0) {
    outcomes[outcomeIndex].priority = priority
    localFormData.value.solutionNeeds.outcomes = outcomes
    emit('update-form-data', localFormData.value)
  }
}

const isChallengeSelected = (challengeId: string): boolean => {
  return selectedChallenges.value.includes(challengeId)
}

const toggleChallenge = (challengeId: string, challengeLabel: string) => {
  const challenges = [...selectedChallenges.value]
  const index = challenges.indexOf(challengeId)
  
  if (index >= 0) {
    challenges.splice(index, 1)
  } else {
    challenges.push(challengeId)
  }
  
  selectedChallenges.value = challenges
  
  // Update form data with selected challenge labels
  const challengeLabels = challenges.map(id => {
    const challenge = serviceConfig.challenges.value.find(c => c.id === id)
    return challenge?.label || id
  })
  
  localFormData.value.solutionNeeds.challenges = challengeLabels
  emit('update-form-data', localFormData.value)
}

// Watch for external form data changes
watch(() => props.formData, (newData) => {
  localFormData.value = { ...newData }
}, { deep: true })

// Watch for local changes and emit updates
watch(localFormData, (newData) => {
  emit('update-form-data', newData)
}, { deep: true })

// Watch for custom challenges
watch(customChallenges, (newCustomChallenges) => {
  const updatedData = { ...localFormData.value }
  if (!updatedData.metadata) {
    updatedData.metadata = {
      serviceType: props.serviceType,
      startedAt: new Date(),
      source: 'website'
    }
  }
  
  updatedData.metadata = {
    ...updatedData.metadata,
    customChallenges: newCustomChallenges
  }
  
  localFormData.value = updatedData
  emit('update-form-data', updatedData)
})

// Watch for service question answers
watch(serviceQuestionAnswers, (newAnswers) => {
  // Store service-specific answers in metadata or custom field
  const updatedData = { ...localFormData.value }
  if (!updatedData.metadata) {
    updatedData.metadata = {
      serviceType: props.serviceType,
      startedAt: new Date(),
      source: 'website'
    }
  }
  
  // Store service-specific answers
  updatedData.metadata = {
    ...updatedData.metadata,
    serviceQuestions: newAnswers
  }
  
  localFormData.value = updatedData
  emit('update-form-data', updatedData)
}, { deep: true })
</script>

<style scoped>
.solution-needs-form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.section-header {
  margin-bottom: 1rem;
}

.section-title {
  font-family: var(--font-family-primary, 'Agrandir Grand', sans-serif);
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.section-description {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
}

.section-note {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.75rem;
  color: #9ca3af;
  margin: 0.25rem 0 0 0;
  font-style: italic;
}

.challenges-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.challenge-item {
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.25rem;
  transition: all 0.2s ease;
  cursor: pointer;
}

.challenge-item:hover {
  border-color: #d1d5db;
  background-color: #f9fafb;
}

.challenge-item.selected {
  border-color: #667eea;
  background-color: #f0f4ff;
}

.challenge-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.challenge-header {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.challenge-checkbox {
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.125rem;
  cursor: pointer;
}

.challenge-label {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
  cursor: pointer;
  flex: 1;
  line-height: 1.4;
}

.challenge-description {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
  margin-left: 2rem;
}

.custom-challenges {
  margin-top: 1rem;
}

.outcomes-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.outcome-item {
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.25rem;
  transition: all 0.2s ease;
  cursor: pointer;
}

.outcome-item:hover {
  border-color: #d1d5db;
  background-color: #f9fafb;
}

.outcome-item.selected {
  border-color: #667eea;
  background-color: #f0f4ff;
}

.outcome-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.outcome-header {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.outcome-checkbox {
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.125rem;
  cursor: pointer;
}

.outcome-label {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
  cursor: pointer;
  flex: 1;
  line-height: 1.4;
}

.outcome-description {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
  margin-left: 2rem;
}

.priority-selector {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-left: 2rem;
  margin-top: 0.5rem;
}

.priority-label {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.priority-select {
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.875rem;
  background: white;
  cursor: pointer;
}

.priority-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-row {
  width: 100%;
}

.solution-preview {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}

.preview-card {
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
}

.preview-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.preview-icon {
  font-size: 1.5rem;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.preview-title {
  font-family: var(--font-family-primary, 'Agrandir Grand', sans-serif);
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.preview-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.preview-item {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #0f172a;
  line-height: 1.5;
}

.preview-item strong {
  color: #1e293b;
  font-weight: 600;
}

@media (max-width: 768px) {
  .solution-needs-form {
    gap: 1.5rem;
  }
  
  .challenge-item {
    padding: 1rem;
  }
  
  .challenge-description {
    margin-left: 1.5rem;
  }
  
  .outcome-item {
    padding: 1rem;
  }
  
  .outcome-description,
  .priority-selector {
    margin-left: 1.5rem;
  }
  
  .priority-selector {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .preview-card {
    padding: 1rem;
  }
  
  .preview-header {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
  }
}
</style>