<template>
  <div v-if="showConsent" class="privacy-consent-overlay">
    <div class="consent-modal" role="dialog" aria-labelledby="consent-title" aria-modal="true">
      <div class="consent-header">
        <h2 id="consent-title" class="consent-title">Your Privacy Matters</h2>
        <p class="consent-subtitle">
          We respect your privacy and are committed to protecting your personal data.
        </p>
      </div>

      <div class="consent-content">
        <div class="consent-section">
          <h3 class="section-title">What data do we collect?</h3>
          <ul class="data-list">
            <li>Contact information (name, email, phone) that you provide</li>
            <li>Company information for consultation purposes</li>
            <li>Your preferences and requirements for our services</li>
            <li>Technical data to improve our website performance</li>
          </ul>
        </div>

        <div class="consent-section">
          <h3 class="section-title">How do we use your data?</h3>
          <ul class="data-list">
            <li>To provide personalized consultation services</li>
            <li>To contact you about your inquiry</li>
            <li>To improve our services and website</li>
            <li>To comply with legal obligations</li>
          </ul>
        </div>

        <div class="consent-categories">
          <h3 class="section-title">Consent Categories</h3>
          
          <div class="category-item">
            <label class="category-label">
              <input
                type="checkbox"
                v-model="consentCategories.necessary"
                disabled
                class="category-checkbox"
              />
              <div class="category-content">
                <span class="category-name">Necessary</span>
                <span class="category-description">
                  Required for the website to function properly. Cannot be disabled.
                </span>
              </div>
            </label>
          </div>

          <div class="category-item">
            <label class="category-label">
              <input
                type="checkbox"
                v-model="consentCategories.functional"
                class="category-checkbox"
              />
              <div class="category-content">
                <span class="category-name">Functional</span>
                <span class="category-description">
                  Enables enhanced functionality like form auto-save and session recovery.
                </span>
              </div>
            </label>
          </div>

          <div class="category-item">
            <label class="category-label">
              <input
                type="checkbox"
                v-model="consentCategories.analytics"
                class="category-checkbox"
              />
              <div class="category-content">
                <span class="category-name">Analytics</span>
                <span class="category-description">
                  Helps us understand how you use our website to improve your experience.
                </span>
              </div>
            </label>
          </div>
        </div>

        <div class="consent-rights">
          <h3 class="section-title">Your Rights</h3>
          <p class="rights-text">
            You have the right to access, update, or delete your personal data at any time.
            You can also withdraw your consent or request data portability.
          </p>
          <div class="rights-links">
            <a :href="privacyPolicyUrl" target="_blank" class="rights-link">
              Privacy Policy
            </a>
            <a :href="termsOfServiceUrl" target="_blank" class="rights-link">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      <div class="consent-actions">
        <button
          type="button"
          class="btn btn-secondary"
          @click="rejectAll"
        >
          Reject All
        </button>
        <button
          type="button"
          class="btn btn-outline"
          @click="acceptNecessary"
        >
          Accept Necessary Only
        </button>
        <button
          type="button"
          class="btn btn-primary"
          @click="acceptAll"
        >
          Accept All
        </button>
      </div>

      <div class="consent-footer">
        <p class="footer-text">
          By continuing to use our website, you acknowledge that you have read and understood our privacy practices.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { PrivacyUtils } from '@/utils/security'

const emit = defineEmits<{
  'consent-given': [categories: string[]]
  'consent-rejected': []
}>()

const showConsent = ref(false)
const consentCategories = ref({
  necessary: true, // Always true, cannot be disabled
  functional: true,
  analytics: false
})

const privacyPolicyUrl = computed(() => PrivacyUtils.getPrivacyPolicyUrl())
const termsOfServiceUrl = computed(() => PrivacyUtils.getTermsOfServiceUrl())

const acceptAll = () => {
  const categories = Object.keys(consentCategories.value).filter(
    key => consentCategories.value[key as keyof typeof consentCategories.value]
  )
  
  PrivacyUtils.recordConsent(true, categories)
  emit('consent-given', categories)
  showConsent.value = false
}

const acceptNecessary = () => {
  const categories = ['necessary']
  
  PrivacyUtils.recordConsent(true, categories)
  emit('consent-given', categories)
  showConsent.value = false
}

const rejectAll = () => {
  PrivacyUtils.recordConsent(false, ['necessary'])
  emit('consent-rejected')
  showConsent.value = false
}

onMounted(() => {
  showConsent.value = PrivacyUtils.shouldShowPrivacyNotice()
})
</script>

<style scoped>
.privacy-consent-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
}

.consent-modal {
  background: white;
  border-radius: 16px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  outline: none;
}

.consent-header {
  padding: 2rem 2rem 1rem 2rem;
  text-align: center;
  border-bottom: 1px solid #e5e7eb;
}

.consent-title {
  font-family: var(--font-family-primary, 'Agrandir Grand', sans-serif);
  font-size: 1.75rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.75rem 0;
}

.consent-subtitle {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 1rem;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
}

.consent-content {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.consent-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.section-title {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 1.125rem;
  font-weight: 600;
  color: #374151;
  margin: 0;
}

.data-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.data-list li {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.5;
  padding-left: 1.5rem;
  position: relative;
}

.data-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #667eea;
  font-weight: bold;
}

.consent-categories {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.category-item {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  transition: border-color 0.2s ease;
}

.category-item:hover {
  border-color: #d1d5db;
}

.category-label {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  cursor: pointer;
}

.category-checkbox {
  width: 1.125rem;
  height: 1.125rem;
  margin-top: 0.125rem;
  cursor: pointer;
}

.category-checkbox:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.category-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.category-name {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 1rem;
  font-weight: 600;
  color: #374151;
}

.category-description {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.4;
}

.consent-rights {
  background: #f8fafc;
  border-radius: 8px;
  padding: 1.5rem;
}

.rights-text {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.5;
  margin: 0 0 1rem 0;
}

.rights-links {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.rights-link {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}

.rights-link:hover {
  color: #5a67d8;
  text-decoration: underline;
}

.consent-actions {
  display: flex;
  gap: 1rem;
  padding: 1.5rem 2rem;
  border-top: 1px solid #e5e7eb;
  justify-content: flex-end;
}

.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-secondary {
  background: #f3f4f6;
  color: #6b7280;
  border: 1px solid #d1d5db;
}

.btn-secondary:hover {
  background: #e5e7eb;
  color: #4b5563;
}

.btn-outline {
  background: white;
  color: #667eea;
  border: 1px solid #667eea;
}

.btn-outline:hover {
  background: #667eea;
  color: white;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.consent-footer {
  padding: 1rem 2rem 2rem 2rem;
  text-align: center;
}

.footer-text {
  font-family: var(--font-family-secondary, 'Inter', sans-serif);
  font-size: 0.75rem;
  color: #9ca3af;
  margin: 0;
  line-height: 1.4;
}

@media (max-width: 768px) {
  .privacy-consent-overlay {
    padding: 0.5rem;
  }
  
  .consent-modal {
    max-height: 95vh;
  }
  
  .consent-header {
    padding: 1.5rem 1.5rem 1rem 1.5rem;
  }
  
  .consent-title {
    font-size: 1.5rem;
  }
  
  .consent-content {
    padding: 1.5rem;
    gap: 1.5rem;
  }
  
  .consent-actions {
    flex-direction: column;
    padding: 1rem 1.5rem 1.5rem 1.5rem;
  }
  
  .rights-links {
    flex-direction: column;
    gap: 0.5rem;
  }
}

@media (max-width: 480px) {
  .consent-header {
    padding: 1rem;
  }
  
  .consent-title {
    font-size: 1.25rem;
  }
  
  .consent-content {
    padding: 1rem;
  }
  
  .category-item {
    padding: 0.75rem;
  }
  
  .consent-actions {
    padding: 1rem;
  }
}
</style>