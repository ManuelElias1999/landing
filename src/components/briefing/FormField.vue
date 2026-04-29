<template>
  <div 
    class="form-field" 
    :class="{ 
      'has-error': hasError,
      'error-shake': showError,
      'fade-in-up': true
    }"
  >
    <label v-if="label" :for="fieldId" class="field-label">
      {{ label }}
      <span v-if="required" class="required-indicator">*</span>
    </label>
    
    <div class="field-wrapper">
      <!-- Text Input -->
      <input
        v-if="type === 'text' || type === 'email' || type === 'tel'"
        :id="fieldId"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :data-field="fieldName"
        class="field-input"
        @input="handleInput"
        @blur="handleBlur"
      />
      
      <!-- Textarea -->
      <textarea
        v-else-if="type === 'textarea'"
        :id="fieldId"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :rows="rows"
        :data-field="fieldName"
        class="field-textarea"
        @input="handleInput"
        @blur="handleBlur"
      ></textarea>
      
      <!-- Select -->
      <select
        v-else-if="type === 'select'"
        :id="fieldId"
        :value="modelValue"
        :required="required"
        :disabled="disabled"
        :data-field="fieldName"
        class="field-select"
        @change="handleInput"
        @blur="handleBlur"
      >
        <option value="" disabled>{{ placeholder || 'Select an option' }}</option>
        <option 
          v-for="option in options" 
          :key="option.value" 
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>
      
      <!-- Multi-select checkboxes -->
      <div v-else-if="type === 'multiselect'" class="field-multiselect">
        <div 
          v-for="option in options" 
          :key="option.value"
          class="checkbox-item"
        >
          <input
            :id="`${fieldId}-${option.value}`"
            type="checkbox"
            :value="option.value"
            :checked="(modelValue as string[])?.includes(option.value)"
            :disabled="disabled"
            class="checkbox-input"
            @change="handleMultiSelectChange"
          />
          <label :for="`${fieldId}-${option.value}`" class="checkbox-label">
            {{ option.label }}
          </label>
        </div>
      </div>
      
      <!-- Radio buttons -->
      <div v-else-if="type === 'radio'" class="field-radio">
        <div 
          v-for="option in options" 
          :key="option.value"
          class="radio-item"
        >
          <input
            :id="`${fieldId}-${option.value}`"
            type="radio"
            :name="fieldId"
            :value="option.value"
            :checked="modelValue === option.value"
            :disabled="disabled"
            class="radio-input"
            @change="handleInput"
          />
          <label :for="`${fieldId}-${option.value}`" class="radio-label">
            {{ option.label }}
          </label>
        </div>
      </div>
    </div>
    
    <!-- Help text -->
    <div v-if="helpText" class="field-help">
      {{ helpText }}
    </div>
    
    <!-- Error message -->
    <div v-if="errorMessage" class="field-error">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useResponsive, useTouchInteractions } from '@/composables/useResponsive'

interface Option {
  value: string
  label: string
}

interface Props {
  modelValue: string | string[] | number | boolean
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'multiselect' | 'radio'
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  options?: Option[]
  rows?: number
  helpText?: string
  errorMessage?: string
  fieldName?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  required: false,
  disabled: false,
  rows: 3,
  options: () => []
})

const emit = defineEmits<{
  'update:modelValue': [value: string | string[] | number | boolean]
  blur: [event: Event]
}>()

const fieldId = ref(`field-${Math.random().toString(36).substr(2, 9)}`)

const { isMobile, isTouchDevice } = useResponsive()
const { handleTouchStart, handleTouchEnd } = useTouchInteractions()

const hasError = computed(() => !!props.errorMessage)
const isTouch = computed(() => isTouchDevice.value)
const showError = ref(false)

// Watch for error changes to trigger animation
watch(() => props.errorMessage, (newError, oldError) => {
  if (newError && !oldError) {
    showError.value = true
    // Reset after animation
    setTimeout(() => {
      showError.value = false
    }, 500)
  }
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  emit('update:modelValue', target.value)
}

const handleBlur = (event: Event) => {
  emit('blur', event)
}

const handleMultiSelectChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const currentValue = (props.modelValue as string[]) || []
  
  if (target.checked) {
    emit('update:modelValue', [...currentValue, target.value])
  } else {
    emit('update:modelValue', currentValue.filter(v => v !== target.value))
  }
}
</script>

<style scoped>
.form-field {
  margin-bottom: 1.5rem;
}

.field-label {
  display: block;
  font-weight: 600;
  font-size: 0.875rem;
  color: #374151;
  margin-bottom: 0.5rem;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
}

.required-indicator {
  color: #dc2626;
  margin-left: 0.25rem;
}

.field-wrapper {
  position: relative;
}

.field-input,
.field-textarea,
.field-select {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1rem;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
  background: white;
  min-height: 44px; /* Touch-friendly minimum */
  -webkit-appearance: none;
  appearance: none;
}

.field-input:focus,
.field-textarea:focus,
.field-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  transform: translateY(-1px);
}

.field-textarea {
  resize: vertical;
  min-height: 100px;
}

.field-select {
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 0.75rem center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;
  padding-right: 2.5rem;
}

.field-multiselect,
.field-radio {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.checkbox-item,
.radio-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.checkbox-input,
.radio-input {
  width: 1.125rem;
  height: 1.125rem;
  cursor: pointer;
  min-width: 44px;
  min-height: 44px;
  margin: -11px; /* Negative margin to maintain visual size while expanding touch area */
}

.checkbox-label,
.radio-label {
  font-size: 0.875rem;
  color: #374151;
  cursor: pointer;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
}

.field-help {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: #6b7280;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
}

.field-error {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: #dc2626;
  font-weight: 500;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
}

.has-error .field-input,
.has-error .field-textarea,
.has-error .field-select {
  border-color: #dc2626;
}

.has-error .field-input:focus,
.has-error .field-textarea:focus,
.has-error .field-select:focus {
  border-color: #dc2626;
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
}

.field-input:disabled,
.field-textarea:disabled,
.field-select:disabled {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

/* Touch device optimizations */
@media (hover: none) and (pointer: coarse) {
  .field-input,
  .field-textarea,
  .field-select {
    padding: 1rem;
    font-size: 16px; /* Prevents zoom on iOS */
    border-radius: 8px;
  }
  
  .checkbox-item,
  .radio-item {
    padding: 0.5rem;
    margin: -0.5rem;
    border-radius: 8px;
    transition: background-color 0.2s ease;
  }
  
  .checkbox-item:active,
  .radio-item:active {
    background-color: rgba(102, 126, 234, 0.1);
  }
  
  .checkbox-label,
  .radio-label {
    font-size: 1rem;
    line-height: 1.5;
  }
}

@media (max-width: 768px) {
  .field-input,
  .field-textarea,
  .field-select {
    padding: 0.875rem 1rem;
    font-size: 16px; /* Prevents zoom on iOS */
  }
  
  .field-multiselect,
  .field-radio {
    gap: 0.75rem;
  }
  
  .checkbox-item,
  .radio-item {
    gap: 0.75rem;
    padding: 0.75rem;
    margin: -0.25rem;
    border-radius: 8px;
  }
  
  .checkbox-input,
  .radio-input {
    width: 1.25rem;
    height: 1.25rem;
    min-width: 44px;
    min-height: 44px;
    margin: -11px;
  }
  
  .checkbox-label,
  .radio-label {
    font-size: 1rem;
    line-height: 1.5;
  }
}

@media (max-width: 640px) {
  .field-input,
  .field-textarea,
  .field-select {
    padding: 1rem;
    border-radius: 8px;
  }
  
  .field-multiselect,
  .field-radio {
    gap: 1rem;
  }
  
  .checkbox-item,
  .radio-item {
    padding: 1rem;
    margin: -0.5rem;
    border-radius: 12px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
  }
  
  .checkbox-item:active,
  .radio-item:active {
    background-color: #f1f5f9;
    border-color: #cbd5e1;
  }
}

@media (max-width: 480px) {
  .form-field {
    margin-bottom: 1.25rem;
  }
  
  .field-label {
    font-size: 1rem;
    margin-bottom: 0.75rem;
  }
  
  .field-help {
    font-size: 0.875rem;
    margin-top: 0.75rem;
  }
  
  .field-error {
    font-size: 0.875rem;
    margin-top: 0.75rem;
  }
}
</style>