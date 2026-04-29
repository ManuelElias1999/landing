<template>
  <section class="technical-faq" id="faq">
    <div class="container">
      <div class="faq-header">
        <h2 class="faq-title">{{ t('faq.title') }}</h2>
        <p class="faq-subtitle">{{ t('faq.subtitle') }}</p>
      </div>

      <div class="faq-grid">
        <details 
          v-for="(item, index) in faqItems" 
          :key="index"
          class="faq-item"
        >
          <summary class="faq-question">
            <span class="question-text">{{ item.question }}</span>
            <span class="toggle-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </summary>
          <div class="faq-answer">
            <p>{{ item.answer }}</p>
          </div>
        </details>
      </div>

      <!-- Best Value Callout -->
      <div class="best-value-callout">
        <div class="callout-icon">💡</div>
        <div class="callout-content">
          <p class="callout-text">{{ t('faq.bestValueNote') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '@/composables/useLanguage'

const { t } = useLanguage()

interface FAQItem {
  question: string
  answer: string
}

const faqItems = computed<FAQItem[]>(() => {
  const questions = t('faq.questions') as FAQItem[]
  return questions || []
})
</script>

<style scoped>
.technical-faq {
  padding: var(--spacing-4xl) 0;
  background: linear-gradient(180deg, var(--color-background) 0%, rgba(255, 255, 255, 0.98) 100%);
  position: relative;
}

.faq-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.faq-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
  line-height: var(--line-height-tight);
}

.faq-subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
  line-height: var(--line-height-relaxed);
}

.faq-grid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  max-width: 900px;
  margin: 0 auto;
}

.faq-item {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: var(--border-radius-xl);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.03),
    0 0 0 1px rgba(255, 255, 255, 0.5) inset;
}

.faq-item:hover {
  box-shadow: 
    0 8px 24px rgba(0, 0, 0, 0.06),
    0 0 0 1px rgba(255, 255, 255, 0.8) inset;
  transform: translateY(-2px);
}

.faq-item[open] {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 
    0 12px 32px rgba(0, 0, 0, 0.08),
    0 0 0 1px rgba(52, 152, 219, 0.2) inset;
}

.faq-question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  padding: var(--spacing-lg) var(--spacing-xl);
  cursor: pointer;
  list-style: none;
  font-family: var(--font-family-primary);
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-primary);
  transition: color 0.2s ease;
}

.faq-question::-webkit-details-marker {
  display: none;
}

.faq-question::marker {
  display: none;
}

.faq-question:hover {
  color: var(--color-secondary);
}

.question-text {
  flex: 1;
  line-height: var(--line-height-normal);
}

.toggle-icon {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(52, 152, 219, 0.1);
  color: var(--color-secondary);
  transition: all 0.3s ease;
}

.faq-item[open] .toggle-icon {
  transform: rotate(180deg);
  background: var(--color-secondary);
  color: white;
}

.faq-answer {
  padding: 0 var(--spacing-xl) var(--spacing-lg);
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.faq-answer p {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  color: var(--color-text-light);
  line-height: var(--line-height-relaxed);
  margin: 0;
}

/* Best Value Callout */
.best-value-callout {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  max-width: 900px;
  margin: var(--spacing-2xl) auto 0;
  padding: var(--spacing-lg) var(--spacing-xl);
  background: linear-gradient(135deg, rgba(52, 152, 219, 0.08), rgba(52, 152, 219, 0.03));
  border: 1px solid rgba(52, 152, 219, 0.2);
  border-radius: var(--border-radius-xl);
}

.callout-icon {
  font-size: var(--font-size-xl);
  flex-shrink: 0;
}

.callout-content {
  flex: 1;
}

.callout-text {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  color: var(--color-text);
  line-height: var(--line-height-relaxed);
  margin: 0;
}

/* Responsive Design */
@media (max-width: 768px) {
  .faq-title {
    font-size: var(--font-size-3xl);
  }

  .faq-question {
    padding: var(--spacing-md) var(--spacing-lg);
    font-size: var(--font-size-base);
  }

  .faq-answer {
    padding: 0 var(--spacing-lg) var(--spacing-md);
  }

  .best-value-callout {
    flex-direction: column;
    text-align: center;
    padding: var(--spacing-lg);
  }
}
</style>
