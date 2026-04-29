<template>
  <BaseStep
    :title="t('briefing.steps.companyDetails.title')"
    :subtitle="t('briefing.steps.companyDetails.subtitle')"
    :validation-errors="validationErrors"
  >
    <form class="company-details-form" @submit.prevent>
      <div class="form-row">
        <FormField
          v-model="localFormData.companyInfo.industry"
          type="select"
          :label="t('briefing.steps.companyDetails.fields.industry.label')"
          :placeholder="t('briefing.steps.companyDetails.fields.industry.placeholder')"
          field-name="industry"
          required
          :options="industryOptions"
          :error-message="getFieldError('industry')"
          @blur="validateField('industry')"
        />
      </div>

      <div class="form-row">
        <FormField
          v-model="localFormData.companyInfo.employeeCount"
          type="select"
          :label="t('briefing.steps.companyDetails.fields.employeeCount.label')"
          :placeholder="t('briefing.steps.companyDetails.fields.employeeCount.placeholder')"
          field-name="employeeCount"
          required
          :options="companySizeOptions"
          :error-message="getFieldError('employeeCount')"
          @blur="validateField('employeeCount')"
        />
      </div>

      <div class="form-row">
        <FormField
          v-model="localFormData.companyInfo.techStack"
          type="textarea"
          :label="t('briefing.steps.companyDetails.fields.techStack.label')"
          :placeholder="t('briefing.steps.companyDetails.fields.techStack.placeholder')"
          field-name="techStack"
          :rows="4"
          help-text="Please describe the technologies, software, and systems your company currently uses"
          :error-message="getFieldError('techStack')"
          @blur="validateField('techStack')"
        />
      </div>

      <!-- Company insights based on selections -->
      <div v-if="showCompanyInsights" class="company-insights">
        <div class="insights-card">
          <div class="insights-header">
            <div class="insights-icon">💡</div>
            <h4 class="insights-title">Company Profile Insights</h4>
          </div>
          <div class="insights-content">
            <div v-if="companyProfile.industryInsight" class="insight-item">
              <strong>Industry Focus:</strong> {{ companyProfile.industryInsight }}
            </div>
            <div v-if="companyProfile.sizeInsight" class="insight-item">
              <strong>Company Scale:</strong> {{ companyProfile.sizeInsight }}
            </div>
            <div v-if="companyProfile.techInsight" class="insight-item">
              <strong>Technology Readiness:</strong> {{ companyProfile.techInsight }}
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

// Form options
const industryOptions = [
  { value: 'technology', label: 'Technology & Software' },
  { value: 'healthcare', label: 'Healthcare & Life Sciences' },
  { value: 'finance', label: 'Financial Services' },
  { value: 'retail', label: 'Retail & E-commerce' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'education', label: 'Education' },
  { value: 'real-estate', label: 'Real Estate' },
  { value: 'logistics', label: 'Logistics & Transportation' },
  { value: 'energy', label: 'Energy & Utilities' },
  { value: 'media', label: 'Media & Entertainment' },
  { value: 'consulting', label: 'Consulting & Professional Services' },
  { value: 'government', label: 'Government & Public Sector' },
  { value: 'nonprofit', label: 'Non-profit' },
  { value: 'other', label: 'Other' }
]

const companySizeOptions = [
  { value: '1-10', label: '1-10 employees (Startup)' },
  { value: '11-50', label: '11-50 employees (Small Business)' },
  { value: '51-200', label: '51-200 employees (Growing Company)' },
  { value: '201-1000', label: '201-1,000 employees (Mid-size)' },
  { value: '1001-5000', label: '1,001-5,000 employees (Large)' },
  { value: '5000+', label: '5,000+ employees (Enterprise)' }
]



// Computed properties
const fieldErrors = computed(() => {
  const errors: Record<string, string> = {}
  props.validationErrors.forEach(error => {
    errors[error.field] = error.message
  })
  return errors
})

const showCompanyInsights = computed(() => {
  return localFormData.value.companyInfo.industry && 
         localFormData.value.companyInfo.employeeCount
})

const companyProfile = computed(() => {
  const industry = localFormData.value.companyInfo.industry
  const size = localFormData.value.companyInfo.employeeCount
  const techStack = localFormData.value.companyInfo.techStack

  const insights = {
    industryInsight: '',
    sizeInsight: '',
    techInsight: ''
  }

  // Industry-specific insights
  if (industry) {
    const industryInsights: Record<string, string> = {
      'technology': 'Tech companies often benefit from advanced automation and AI integration',
      'healthcare': 'Healthcare organizations require HIPAA-compliant solutions with high security',
      'finance': 'Financial services need robust security and regulatory compliance features',
      'retail': 'Retail businesses can leverage AI for customer experience and inventory optimization',
      'manufacturing': 'Manufacturing companies benefit from operational optimization and predictive maintenance',
      'education': 'Educational institutions can enhance learning experiences with AI-powered tools',
      'real-estate': 'Real estate companies can automate processes and improve customer interactions',
      'logistics': 'Logistics companies benefit from route optimization and supply chain automation',
      'energy': 'Energy companies can optimize operations and predict maintenance needs',
      'media': 'Media companies can leverage AI for content creation and audience analysis'
    }
    insights.industryInsight = industryInsights[industry] || 'Your industry can benefit from tailored AI solutions'
  }

  // Size-specific insights
  if (size) {
    const sizeInsights: Record<string, string> = {
      '1-10': 'Startups benefit from cost-effective automation to scale efficiently',
      '11-50': 'Small businesses can automate key processes to compete with larger companies',
      '51-200': 'Growing companies need scalable solutions that grow with their business',
      '201-1000': 'Mid-size companies can optimize operations across multiple departments',
      '1001-5000': 'Large companies benefit from enterprise-grade AI solutions',
      '5000+': 'Enterprise organizations can implement comprehensive AI transformation'
    }
    insights.sizeInsight = sizeInsights[size] || 'Your company size is ideal for AI implementation'
  }

  // Tech stack insights
  if (techStack && techStack.length > 0) {
    const techStackLower = techStack.toLowerCase()
    if (techStackLower.includes('aws') || techStackLower.includes('azure') || techStackLower.includes('gcp') || techStackLower.includes('cloud')) {
      insights.techInsight = 'Your cloud infrastructure provides excellent foundation for AI solutions'
    } else if (techStackLower.includes('salesforce') || techStackLower.includes('hubspot') || techStackLower.includes('crm')) {
      insights.techInsight = 'Your CRM systems can be enhanced with AI-powered automation'
    } else if (techStackLower.includes('microsoft') || techStackLower.includes('google') || techStackLower.includes('office')) {
      insights.techInsight = 'Your productivity tools can be integrated with AI workflows'
    } else if (techStackLower.includes('legacy') || techStackLower.includes('mainframe') || techStackLower.includes('old')) {
      insights.techInsight = 'We can help modernize and integrate your legacy systems with AI'
    } else {
      insights.techInsight = 'Your current tech stack provides good integration opportunities'
    }
  }

  return insights
})

// Methods
const getFieldError = (fieldName: string): string => {
  return fieldErrors.value[fieldName] || ''
}

const validateField = (fieldName: string) => {
  // Emit updated data when field is validated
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
</script>

<style scoped>
.company-details-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  width: 100%;
}

.company-insights {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}

.insights-card {
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border: 1px solid #bae6fd;
  border-radius: 12px;
  padding: 1.5rem;
}

.insights-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.insights-icon {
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

.insights-title {
  font-family: var(--font-family-primary, 'Agrandir Grand', sans-serif);
  font-size: 1.125rem;
  font-weight: 600;
  color: #0c4a6e;
  margin: 0;
}

.insights-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.insight-item {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #0f172a;
  line-height: 1.5;
  padding: 0.5rem 0;
}

.insight-item strong {
  color: #0c4a6e;
  font-weight: 600;
}

@media (max-width: 768px) {
  .insights-card {
    padding: 1rem;
  }
  
  .insights-header {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
  }
  
  .insights-icon {
    width: 32px;
    height: 32px;
    font-size: 1.25rem;
  }
  
  .insight-item {
    font-size: 0.8rem;
  }
}
</style>