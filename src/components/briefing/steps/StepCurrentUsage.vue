<template>
  <BaseStep
    :title="t('briefing.steps.currentUsage.title')"
    :subtitle="t('briefing.steps.currentUsage.subtitle')"
    :validation-errors="validationErrors"
  >
    <form class="current-usage-form" @submit.prevent>
      <!-- Existing tools and infrastructure -->
      <div class="form-section">
        <div class="section-header">
          <h3 class="section-title">Current {{ serviceConfig.displayName.value }} Infrastructure</h3>
          <p class="section-description">
            Tell us about your existing tools, systems, and processes related to {{ serviceConfig.displayName.value.toLowerCase() }}.
          </p>
        </div>
        
        <FormField
          v-model="localFormData.currentUsage.existingTools"
          type="textarea"
          :label="t('briefing.steps.currentUsage.fields.existingTools.label')"
          :placeholder="t('briefing.steps.currentUsage.fields.existingTools.placeholder')"
          field-name="existingTools"
          :rows="4"
          help-text="Include any relevant software, platforms, or manual processes you currently use"
          :error-message="getFieldError('existingTools')"
          @blur="validateField('existingTools')"
        />
      </div>

      <!-- Previous implementation attempts -->
      <div class="form-section">
        <div class="section-header">
          <h3 class="section-title">Previous Implementation Experience</h3>
          <p class="section-description">
            Have you tried implementing similar solutions before?
          </p>
        </div>

        <FormField
          v-model="localFormData.currentUsage.previousAttempts"
          type="radio"
          :label="t('briefing.steps.currentUsage.fields.previousAttempts.label')"
          field-name="previousAttempts"
          required
          :options="previousAttemptsOptions"
          :error-message="getFieldError('previousAttempts')"
          @blur="validateField('previousAttempts')"
        />

        <!-- Conditional details for previous attempts -->
        <div v-if="localFormData.currentUsage.previousAttempts === 'yes'" class="conditional-field">
          <FormField
            v-model="localFormData.currentUsage.attemptDetails"
            type="textarea"
            :label="t('briefing.steps.currentUsage.fields.attemptDetails.label')"
            :placeholder="t('briefing.steps.currentUsage.fields.attemptDetails.placeholder')"
            field-name="attemptDetails"
            :rows="3"
            help-text="This helps us avoid past pitfalls and build on previous successes"
            :error-message="getFieldError('attemptDetails')"
            @blur="validateField('attemptDetails')"
          />
        </div>
      </div>

      <!-- Technical team and resources -->
      <div class="form-section">
        <div class="section-header">
          <h3 class="section-title">Technical Team & Resources</h3>
          <p class="section-description">
            What technical resources do you have available for this project?
          </p>
        </div>

        <FormField
          v-model="localFormData.currentUsage.technicalTeam"
          type="select"
          :label="t('briefing.steps.currentUsage.fields.technicalTeam.label')"
          :placeholder="t('briefing.steps.currentUsage.fields.technicalTeam.placeholder')"
          field-name="technicalTeam"
          required
          :options="technicalTeamOptions"
          :error-message="getFieldError('technicalTeam')"
          @blur="validateField('technicalTeam')"
        />
      </div>

      <!-- Success criteria definition -->
      <div class="form-section">
        <div class="section-header">
          <h3 class="section-title">Success Criteria</h3>
          <p class="section-description">
            How will you measure the success of this {{ serviceConfig.displayName.value.toLowerCase() }} implementation?
          </p>
        </div>

        <div class="success-criteria-container">
          <div class="criteria-grid">
            <div 
              v-for="criterion in serviceSuccessCriteria" 
              :key="criterion.id"
              class="criterion-item"
              :class="{ 'selected': isCriterionSelected(criterion.id) }"
            >
              <div class="criterion-content">
                <input
                  :id="`criterion-${criterion.id}`"
                  type="checkbox"
                  :value="criterion.id"
                  :checked="isCriterionSelected(criterion.id)"
                  class="criterion-checkbox"
                  @change="toggleCriterion(criterion.id, criterion.label)"
                />
                <label :for="`criterion-${criterion.id}`" class="criterion-label">
                  {{ criterion.label }}
                </label>
              </div>
            </div>
          </div>

          <!-- Custom success criteria -->
          <div class="custom-criteria">
            <FormField
              v-model="customSuccessCriteria"
              type="textarea"
              :label="t('briefing.steps.currentUsage.fields.customSuccessCriteria.label')"
              :placeholder="t('briefing.steps.currentUsage.fields.customSuccessCriteria.placeholder')"
              field-name="customSuccessCriteria"
              :rows="3"
              help-text="Optional: Add any custom KPIs or success metrics specific to your business"
              @blur="validateField('customSuccessCriteria')"
            />
          </div>
        </div>
      </div>

      <!-- Integration requirements -->
      <div class="form-section">
        <div class="section-header">
          <h3 class="section-title">Integration Requirements</h3>
          <p class="section-description">
            What systems need to integrate with your {{ serviceConfig.displayName.value.toLowerCase() }} solution?
          </p>
        </div>

        <FormField
          v-model="integrationRequirements"
          type="textarea"
          :label="t('briefing.steps.currentUsage.fields.integrationRequirements.label')"
          :placeholder="t('briefing.steps.currentUsage.fields.integrationRequirements.placeholder')"
          field-name="integrationRequirements"
          :rows="3"
          help-text="Include CRMs, ERPs, databases, APIs, or any other systems"
          @blur="validateField('integrationRequirements')"
        />
      </div>

      <!-- Readiness assessment -->
      <div v-if="showReadinessAssessment" class="readiness-assessment">
        <div class="assessment-card">
          <div class="assessment-header">
            <div class="assessment-icon">📊</div>
            <h4 class="assessment-title">Implementation Readiness Assessment</h4>
          </div>
          <div class="assessment-content">
            <div class="readiness-item">
              <div class="readiness-label">Technical Readiness:</div>
              <div class="readiness-score" :class="readinessScores.technical.class">
                {{ readinessScores.technical.label }}
              </div>
            </div>
            <div class="readiness-item">
              <div class="readiness-label">Team Readiness:</div>
              <div class="readiness-score" :class="readinessScores.team.class">
                {{ readinessScores.team.label }}
              </div>
            </div>
            <div class="readiness-item">
              <div class="readiness-label">Success Clarity:</div>
              <div class="readiness-score" :class="readinessScores.success.class">
                {{ readinessScores.success.label }}
              </div>
            </div>
            <div class="readiness-summary">
              <strong>Overall Assessment:</strong> {{ overallReadiness }}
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
import type { BriefingFormData, ValidationError, ServiceType } from '@/types/briefing'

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

// Additional form fields
const customSuccessCriteria = ref('')
const integrationRequirements = ref('')
const selectedSuccessCriteria = ref<string[]>([])

// Form options
const previousAttemptsOptions = [
  { value: 'yes', label: 'Yes, we have tried similar implementations' },
  { value: 'no', label: 'No, this is our first attempt' },
  { value: 'partial', label: 'We have some experience but not comprehensive' }
]

const technicalTeamOptions = [
  { value: 'full-team', label: 'Dedicated technical team available' },
  { value: 'part-time', label: 'Part-time technical resources' },
  { value: 'external-help', label: 'Need external technical support' },
  { value: 'limited', label: 'Limited technical resources' },
  { value: 'no-team', label: 'No dedicated technical team' }
]

// Computed properties
const serviceSuccessCriteria = computed(() => {
  const criteria = serviceConfig.successCriteria.value.map((criterion, index) => ({
    id: `criterion-${index}`,
    label: criterion
  }))
  
  // Add some common success criteria
  const commonCriteria = [
    { id: 'roi-improvement', label: 'Measurable ROI improvement' },
    { id: 'user-adoption', label: 'High user adoption rate' },
    { id: 'time-savings', label: 'Significant time savings' },
    { id: 'cost-reduction', label: 'Cost reduction' },
    { id: 'quality-improvement', label: 'Quality improvement' }
  ]
  
  return [...criteria, ...commonCriteria]
})

const fieldErrors = computed(() => {
  const errors: Record<string, string> = {}
  props.validationErrors.forEach(error => {
    errors[error.field] = error.message
  })
  return errors
})

const showReadinessAssessment = computed(() => {
  return localFormData.value.currentUsage.technicalTeam && 
         selectedSuccessCriteria.value.length > 0
})

const readinessScores = computed(() => {
  const technical = getTechnicalReadiness()
  const team = getTeamReadiness()
  const success = getSuccessReadiness()
  
  return { technical, team, success }
})

const overallReadiness = computed(() => {
  const scores = readinessScores.value
  const avgScore = (scores.technical.score + scores.team.score + scores.success.score) / 3
  
  if (avgScore >= 8) return 'Excellent - Ready to proceed'
  if (avgScore >= 6) return 'Good - Minor preparation needed'
  if (avgScore >= 4) return 'Fair - Some preparation required'
  return 'Needs preparation - Let\'s discuss readiness steps'
})

// Methods
const getFieldError = (fieldName: string): string => {
  return fieldErrors.value[fieldName] || ''
}

const validateField = (fieldName: string) => {
  emit('update-form-data', localFormData.value)
}

const isCriterionSelected = (criterionId: string): boolean => {
  return selectedSuccessCriteria.value.includes(criterionId)
}

const toggleCriterion = (criterionId: string, criterionLabel: string) => {
  const criteria = [...selectedSuccessCriteria.value]
  const index = criteria.indexOf(criterionId)
  
  if (index >= 0) {
    criteria.splice(index, 1)
  } else {
    criteria.push(criterionId)
  }
  
  selectedSuccessCriteria.value = criteria
  
  // Store in form data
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
    successCriteria: criteria,
    customSuccessCriteria: customSuccessCriteria.value,
    integrationRequirements: integrationRequirements.value
  }
  
  localFormData.value = updatedData
  emit('update-form-data', updatedData)
}

const getTechnicalReadiness = () => {
  const team = localFormData.value.currentUsage.technicalTeam
  const hasTools = localFormData.value.currentUsage.existingTools.length > 0
  
  let score = 5 // Base score
  
  if (team === 'full-team') score += 3
  else if (team === 'part-time') score += 2
  else if (team === 'external-help') score += 1
  
  if (hasTools) score += 2
  
  if (score >= 8) return { score, label: 'High', class: 'high' }
  if (score >= 6) return { score, label: 'Medium', class: 'medium' }
  return { score, label: 'Low', class: 'low' }
}

const getTeamReadiness = () => {
  const previousAttempts = localFormData.value.currentUsage.previousAttempts
  const team = localFormData.value.currentUsage.technicalTeam
  
  let score = 5 // Base score
  
  if (previousAttempts === 'yes') score += 3
  else if (previousAttempts === 'partial') score += 2
  else if (previousAttempts === 'no') score += 1
  
  if (team === 'full-team' || team === 'part-time') score += 2
  
  if (score >= 8) return { score, label: 'High', class: 'high' }
  if (score >= 6) return { score, label: 'Medium', class: 'medium' }
  return { score, label: 'Low', class: 'low' }
}

const getSuccessReadiness = () => {
  const criteriaCount = selectedSuccessCriteria.value.length
  const hasCustom = customSuccessCriteria.value.length > 0
  
  let score = 3 // Base score
  
  score += Math.min(criteriaCount, 5) // Up to 5 points for criteria
  if (hasCustom) score += 2
  
  if (score >= 8) return { score, label: 'High', class: 'high' }
  if (score >= 6) return { score, label: 'Medium', class: 'medium' }
  return { score, label: 'Low', class: 'low' }
}

// Watch for external form data changes
watch(() => props.formData, (newData) => {
  localFormData.value = { ...newData }
}, { deep: true })

// Watch for local changes and emit updates
watch(localFormData, (newData) => {
  emit('update-form-data', newData)
}, { deep: true })

// Watch for additional fields
watch([customSuccessCriteria, integrationRequirements], () => {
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
    customSuccessCriteria: customSuccessCriteria.value,
    integrationRequirements: integrationRequirements.value
  }
  
  localFormData.value = updatedData
  emit('update-form-data', updatedData)
})
</script>

<style scoped>
.current-usage-form {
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

.conditional-field {
  margin-top: 1rem;
  padding-left: 1rem;
  border-left: 3px solid #e5e7eb;
}

.success-criteria-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.criteria-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}

.criterion-item {
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  transition: all 0.2s ease;
  cursor: pointer;
}

.criterion-item:hover {
  border-color: #d1d5db;
  background-color: #f9fafb;
}

.criterion-item.selected {
  border-color: #667eea;
  background-color: #f0f4ff;
}

.criterion-content {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.criterion-checkbox {
  width: 1.125rem;
  height: 1.125rem;
  margin-top: 0.125rem;
  cursor: pointer;
}

.criterion-label {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  color: #1f2937;
  cursor: pointer;
  flex: 1;
  line-height: 1.4;
}

.custom-criteria {
  margin-top: 1rem;
}

.readiness-assessment {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}

.assessment-card {
  background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);
  border: 1px solid #bbf7d0;
  border-radius: 12px;
  padding: 1.5rem;
}

.assessment-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.assessment-icon {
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

.assessment-title {
  font-family: var(--font-family-primary, 'Agrandir Grand', sans-serif);
  font-size: 1.125rem;
  font-weight: 600;
  color: #14532d;
  margin: 0;
}

.assessment-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.readiness-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
}

.readiness-label {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.readiness-score {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
}

.readiness-score.high {
  background: #dcfce7;
  color: #166534;
}

.readiness-score.medium {
  background: #fef3c7;
  color: #92400e;
}

.readiness-score.low {
  background: #fee2e2;
  color: #991b1b;
}

.readiness-summary {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #bbf7d0;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #14532d;
}

@media (max-width: 768px) {
  .current-usage-form {
    gap: 1.5rem;
  }
  
  .criteria-grid {
    grid-template-columns: 1fr;
  }
  
  .criterion-item {
    padding: 0.75rem;
  }
  
  .assessment-card {
    padding: 1rem;
  }
  
  .assessment-header {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
  }
  
  .readiness-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
}
</style>