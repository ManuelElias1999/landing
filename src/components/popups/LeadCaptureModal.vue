<template>
  <PopupOverlay :is-open="isOpen" @close="$emit('close')" aria-label="Lead Capture Form">
    <div class="lead-capture-modal">
      <div class="modal-header">
        <h2 class="modal-title">Let's Get Started</h2>
        <p class="modal-subtitle">Please tell us a bit about yourself before we schedule your meeting.</p>
        <button class="close-button" @click="$emit('close')" aria-label="Close modal">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="lead-form">
        <div class="form-group">
          <label for="name">Name</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            placeholder="Your Name"
            :disabled="isSubmitting"
          />
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            placeholder="your@email.com"
            :disabled="isSubmitting"
          />
        </div>

        <div class="form-group">
          <label for="businessNiche">Business Niche / Core</label>
          <input
            id="businessNiche"
            v-model="form.businessNiche"
            type="text"
            required
            placeholder="e.g., E-commerce, Real Estate, Healthcare"
            :disabled="isSubmitting"
          />
        </div>

        <div class="form-actions">
          <button type="submit" class="submit-button" :disabled="isSubmitting">
            <span v-if="isSubmitting">Sending...</span>
            <span v-else>Continue to Scheduling</span>
          </button>
        </div>
      </form>
    </div>
  </PopupOverlay>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import PopupOverlay from './PopupOverlay.vue'
import { sendLeadEmail } from '@/services/emailService'

const props = defineProps<{
  isOpen: boolean
  packageName?: string
  source?: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: any): void
}>()

const isSubmitting = ref(false)
const form = reactive({
  name: '',
  email: '',
  businessNiche: ''
})

const handleSubmit = async () => {
  isSubmitting.value = true
  try {
    await sendLeadEmail({
      ...form,
      package: props.packageName,
      source: props.source
    })
    emit('submit', { ...form })
    // Reset form
    form.name = ''
    form.email = ''
    form.businessNiche = ''
  } catch (error) {
    console.error('Failed to submit lead:', error)
    // Ideally show an error message to the user
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.lead-capture-modal {
  padding: 2rem;
  width: 500px;
  max-width: 100%;
}

.modal-header {
  margin-bottom: 2rem;
  position: relative;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text-primary, #111827);
  margin-bottom: 0.5rem;
}

.modal-subtitle {
  color: var(--color-text-secondary, #6b7280);
  font-size: 0.875rem;
}

.close-button {
  position: absolute;
  top: -1rem;
  right: -1rem;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text-secondary, #6b7280);
  padding: 0.5rem;
  transition: color 0.2s;
}

.close-button:hover {
  color: var(--color-text-primary, #111827);
}

.lead-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-primary, #374151);
}

.form-group input {
  padding: 0.75rem;
  border: 1px solid var(--color-border, #d1d5db);
  border-radius: 0.375rem;
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: var(--color-primary, #2563eb);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.submit-button {
  width: 100%;
  padding: 0.75rem;
  background-color: var(--color-primary, #2563eb);
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-button:hover:not(:disabled) {
  background-color: var(--color-primary-dark, #1d4ed8);
}

.submit-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .modal-title {
    color: #f9fafb;
  }

  .modal-subtitle {
    color: #9ca3af;
  }

  .close-button {
    color: #9ca3af;
  }

  .close-button:hover {
    color: #f9fafb;
  }

  .form-group label {
    color: #e5e7eb;
  }

  .form-group input {
    background-color: #374151;
    border-color: #4b5563;
    color: #f9fafb;
  }

  .form-group input:focus {
    border-color: #60a5fa;
    box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.2);
  }
}
</style>
