<template>
  <BaseStep
    :title="t('briefing.steps.basicInfo.title')"
    :subtitle="t('briefing.steps.basicInfo.subtitle')"
    :validation-errors="allValidationErrors"
    :show-progress="true"
    :current-step="1"
    :total-steps="4"
  >
    <form class="basic-info-form" @submit.prevent>
      <div class="form-row">
        <FormField
          v-model="localFormData.personalInfo.fullName"
          type="text"
          :label="t('briefing.steps.basicInfo.fields.fullName.label')"
          :placeholder="t('briefing.steps.basicInfo.fields.fullName.placeholder')"
          field-name="personalInfo.fullName"
          required
          :error-message="getFieldError('personalInfo.fullName')"
          @blur="handleFieldBlur('personalInfo.fullName')"
        />
      </div>

      <div class="form-row">
        <FormField
          v-model="localFormData.personalInfo.email"
          type="email"
          :label="t('briefing.steps.basicInfo.fields.email.label')"
          :placeholder="t('briefing.steps.basicInfo.fields.email.placeholder')"
          field-name="personalInfo.email"
          required
          :error-message="getFieldError('personalInfo.email')"
          @blur="handleFieldBlur('personalInfo.email')"
        />
      </div>

      <div class="form-row">
        <FormField
          v-model="localFormData.personalInfo.phone"
          type="tel"
          :label="t('briefing.steps.basicInfo.fields.phone.label')"
          :placeholder="t('briefing.steps.basicInfo.fields.phone.placeholder')"
          field-name="personalInfo.phone"
          :help-text="t('briefing.steps.basicInfo.fields.phone.helpText')"
          :error-message="getFieldError('personalInfo.phone')"
          @blur="handleFieldBlur('personalInfo.phone')"
        />
      </div>

      <div class="form-row">
        <FormField
          v-model="localFormData.personalInfo.company"
          type="text"
          :label="t('briefing.steps.basicInfo.fields.company.label')"
          :placeholder="t('briefing.steps.basicInfo.fields.company.placeholder')"
          field-name="personalInfo.company"
          required
          :error-message="getFieldError('personalInfo.company')"
          @blur="handleFieldBlur('personalInfo.company')"
        />
      </div>

      <div class="form-row">
        <FormField
          v-model="localFormData.personalInfo.jobTitle"
          type="text"
          :label="t('briefing.steps.basicInfo.fields.jobTitle.label')"
          :placeholder="t('briefing.steps.basicInfo.fields.jobTitle.placeholder')"
          field-name="personalInfo.jobTitle"
          required
          :error-message="getFieldError('personalInfo.jobTitle')"
          @blur="handleFieldBlur('personalInfo.jobTitle')"
        />
      </div>

      <!-- Service context indicator -->
      <div class="service-context">
        <div class="context-card">
          <div class="context-icon" :style="{ color: serviceConfig.color.value }">
            {{ serviceConfig.icon.value }}
          </div>
          <div class="context-content">
            <h4 class="context-title">{{ t('briefing.steps.basicInfo.serviceContext.consultationTitle', { service: serviceConfig.displayName.value }) }}</h4>
            <p class="context-description">
              {{ t('briefing.steps.basicInfo.serviceContext.consultationDescription', { service: serviceConfig.displayName.value.toLowerCase() }) }}
            </p>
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
import { useFormValidation, briefingValidationConfig } from '@/composables/useFormValidation'
import { useLanguage } from '@/composables/useLanguage'
import { ValidationUtils } from '@/utils/validationUtils'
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
  'validation-change': [errors: ValidationError[]]
}>()

// Service configuration
const serviceConfig = useServiceConfiguration(props.serviceType)
const { t } = useLanguage()

// Local form data for two-way binding
const localFormData = ref<BriefingFormData>({ ...props.formData })

// Form validation setup
const stepValidationConfig = {
  'personalInfo.fullName': briefingValidationConfig['personalInfo.fullName'],
  'personalInfo.email': briefingValidationConfig['personalInfo.email'],
  'personalInfo.phone': briefingValidationConfig['personalInfo.phone'],
  'personalInfo.company': briefingValidationConfig['personalInfo.company'],
  'personalInfo.jobTitle': briefingValidationConfig['personalInfo.jobTitle']
}

const validation = useFormValidation(stepValidationConfig)

// Computed properties
const fieldErrors = computed(() => {
  const errors: Record<string, string> = {}
  // Combine external validation errors with internal validation
  const allErrors = [...props.validationErrors, ...validation.errors.value]
  allErrors.forEach(error => {
    errors[error.field] = error.message
  })
  return errors
})

const allValidationErrors = computed(() => {
  return [...props.validationErrors, ...validation.errors.value]
})

// Methods
const getFieldError = (fieldName: string): string => {
  return fieldErrors.value[fieldName] || ''
}

const validateField = (fieldName: string) => {
  // Perform real-time validation
  validation.validateField(localFormData.value, fieldName)
  
  // Emit updated data and validation state
  emit('update-form-data', localFormData.value)
  emit('validation-change', validation.errors.value)
}

const handleFieldBlur = (fieldName: string) => {
  validation.touchField(fieldName)
  validateField(fieldName)
}

const formatPhoneNumber = (phone: string): string => {
  return ValidationUtils.formatPhoneNumber(phone)
}

// Watch for external form data changes
watch(() => props.formData, (newData) => {
  localFormData.value = { ...newData }
}, { deep: true })

// Watch for local changes and emit updates
watch(localFormData, (newData) => {
  // Format phone number on change
  if (newData.personalInfo.phone) {
    newData.personalInfo.phone = formatPhoneNumber(newData.personalInfo.phone)
  }
  
  emit('update-form-data', newData)
}, { deep: true })

// Validate all fields when component mounts
watch(() => localFormData.value, () => {
  // Only validate touched fields to avoid showing errors immediately
  Object.keys(stepValidationConfig).forEach(fieldPath => {
    if (validation.isFieldTouched(fieldPath)) {
      validation.validateField(localFormData.value, fieldPath)
    }
  })
}, { deep: true, immediate: false })
</script>

<style scoped>
.basic-info-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  width: 100%;
}

.service-context {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}

.context-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.context-icon {
  font-size: 2rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.context-content {
  flex: 1;
}

.context-title {
  font-family: var(--font-family-primary, 'Agrandir Grand', sans-serif);
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.context-description {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .context-card {
    flex-direction: column;
    text-align: center;
    gap: 0.75rem;
  }
  
  .context-icon {
    width: 40px;
    height: 40px;
    font-size: 1.5rem;
  }
}
</style>