<template>
  <div class="base-step fade-in-up">
    <!-- Step header -->
    <div class="step-header">
      <h2 class="step-title">{{ title }}</h2>
      <p v-if="subtitle" class="step-subtitle">{{ subtitle }}</p>
    </div>

    <!-- Validation summary (for accessibility and overview) -->
    <div 
      v-if="showValidationSummary && validationErrors.length > 0" 
      class="validation-summary"
      role="alert"
      aria-live="polite"
    >
      <div class="validation-summary-header">
        <div class="validation-icon">⚠️</div>
        <h3 class="validation-title">
          {{ validationErrors.length }} error{{ validationErrors.length > 1 ? 's' : '' }} need{{ validationErrors.length === 1 ? 's' : '' }} to be fixed
        </h3>
      </div>
      <ul class="validation-list">
        <li 
          v-for="error in validationErrors" 
          :key="error.field"
          class="validation-item"
        >
          <button
            type="button"
            class="validation-link"
            @click="focusField(error.field)"
          >
            {{ getFieldLabel(error.field) }}: {{ error.message }}
          </button>
        </li>
      </ul>
    </div>

    <!-- Step content -->
    <div class="step-content fade-in-up stagger-1">
      <slot />
    </div>

    <!-- Step progress indicator -->
    <div v-if="showProgress" class="step-progress">
      <div class="progress-info">
        <span class="progress-text">
          Step {{ currentStep }} of {{ totalSteps }}
        </span>
        <span class="progress-percentage">
          {{ Math.round((currentStep / totalSteps) * 100) }}% complete
        </span>
      </div>
      <div class="progress-bar">
        <div 
          class="progress-fill"
          :style="{ width: `${(currentStep / totalSteps) * 100}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ValidationError } from '@/types/briefing'

interface Props {
  title: string
  subtitle?: string
  validationErrors?: ValidationError[]
  showValidationSummary?: boolean
  showProgress?: boolean
  currentStep?: number
  totalSteps?: number
}

const props = withDefaults(defineProps<Props>(), {
  validationErrors: () => [],
  showValidationSummary: true,
  showProgress: false,
  currentStep: 1,
  totalSteps: 4
})

// Field label mapping for better error messages
const fieldLabels: Record<string, string> = {
  'personalInfo.fullName': 'Full Name',
  'personalInfo.email': 'Email Address',
  'personalInfo.phone': 'Phone Number',
  'personalInfo.company': 'Company Name',
  'personalInfo.jobTitle': 'Job Title',
  'companyInfo.industry': 'Industry',
  'companyInfo.employeeCount': 'Company Size',
  'companyInfo.revenueRange': 'Revenue Range',
  'companyInfo.techStack': 'Technology Stack',
  'solutionNeeds.challenges': 'Challenges',
  'solutionNeeds.outcomes': 'Desired Outcomes',
  'solutionNeeds.timeline': 'Timeline',
  'solutionNeeds.budgetRange': 'Budget Range',
  'currentUsage.existingTools': 'Existing Tools',
  'currentUsage.previousAttempts': 'Previous Attempts',
  'currentUsage.attemptDetails': 'Attempt Details',
  'currentUsage.technicalTeam': 'Technical Team'
}

// Methods
const getFieldLabel = (fieldPath: string): string => {
  return fieldLabels[fieldPath] || fieldPath.split('.').pop() || fieldPath
}

const focusField = (fieldPath: string) => {
  // Try to find the field element by data-field attribute
  const fieldElement = document.querySelector(`[data-field="${fieldPath}"]`) as HTMLElement
  
  if (fieldElement) {
    fieldElement.focus()
    fieldElement.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'center' 
    })
  } else {
    // Fallback: try to find by field name in the path
    const fieldName = fieldPath.split('.').pop()
    const fallbackElement = document.querySelector(`[data-field*="${fieldName}"]`) as HTMLElement
    
    if (fallbackElement) {
      fallbackElement.focus()
      fallbackElement.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      })
    }
  }
}
</script>

<style scoped>
.base-step {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.step-header {
  text-align: center;
  margin-bottom: 2rem;
}

.step-title {
  font-family: var(--font-family-primary, 'Agrandir Grand', sans-serif);
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 1rem 0;
  line-height: 1.2;
}

.step-subtitle {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 1.125rem;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.validation-summary {
  background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
  border: 2px solid #fca5a5;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.validation-summary-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.validation-icon {
  font-size: 1.5rem;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.validation-title {
  font-family: var(--font-family-primary, 'Agrandir Grand', sans-serif);
  font-size: 1.125rem;
  font-weight: 600;
  color: #991b1b;
  margin: 0;
}

.validation-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.validation-item {
  margin: 0;
}

.validation-link {
  display: block;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #dc2626;
  cursor: pointer;
  transition: background-color 0.2s ease;
  line-height: 1.4;
}

.validation-link:hover,
.validation-link:focus {
  background-color: rgba(220, 38, 38, 0.1);
  outline: 2px solid #dc2626;
  outline-offset: 2px;
}

.step-content {
  margin-bottom: 2rem;
}

.step-progress {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.progress-text,
.progress-percentage {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  color: #6b7280;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
}

/* Screen reader only class for accessibility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 768px) {
  .base-step {
    padding: 1rem;
  }
  
  .step-title {
    font-size: 1.75rem;
  }
  
  .step-subtitle {
    font-size: 1rem;
  }
  
  .validation-summary {
    padding: 1rem;
  }
  
  .validation-summary-header {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
  }
  
  .validation-icon {
    width: 32px;
    height: 32px;
    font-size: 1.25rem;
  }
  
  .progress-info {
    flex-direction: column;
    gap: 0.25rem;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .step-title {
    font-size: 1.5rem;
  }
  
  .step-subtitle {
    font-size: 0.9rem;
  }
  
  .validation-link {
    font-size: 0.8rem;
    padding: 0.375rem 0.5rem;
  }
}
</style>