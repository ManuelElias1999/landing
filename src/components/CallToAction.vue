<template>
  <section class="cta-section">
    <div class="container">
      <div class="cta-content">
        <div class="cta-text">
          <h2 class="cta-title">
            {{ currentLanguage === 'es'
              ? 'Hablemos de cómo automatizar tu empresa'
              : 'Let’s talk about how to automate your business'
            }}
          </h2>

          <p class="cta-description">
            {{ currentLanguage === 'es'
              ? 'Cuéntanos tus ideas y te ayudaremos a convertirlas en soluciones reales de IA y Blockchain, enfocadas en eficiencia, seguridad y resultados medibles.'
              : 'Tell us your ideas and we will help you turn them into real AI and Blockchain solutions focused on efficiency, security, and measurable results.'
            }}
          </p>

          <div class="cta-benefits">
            <div class="benefit-item">
              <span class="benefit-icon">⚡</span>
              <span>
                {{ currentLanguage === 'es' ? 'Evaluación inicial del proyecto' : 'Initial project evaluation' }}
              </span>
            </div>

            <div class="benefit-item">
              <span class="benefit-icon">🎯</span>
              <span>
                {{ currentLanguage === 'es' ? 'Estrategia adaptada a tu negocio' : 'Strategy adapted to your business' }}
              </span>
            </div>

            <div class="benefit-item">
              <span class="benefit-icon">🔒</span>
              <span>
                {{ currentLanguage === 'es' ? 'Enfoque en seguridad y privacidad de datos' : 'Focused on security and data privacy' }}
              </span>
            </div>
          </div>
        </div>

        <div class="cta-action">
          <button class="cta-button-primary" @click="scheduleConsultation">
            <span>
              {{ currentLanguage === 'es' ? 'Agendar una consulta' : 'Book a consultation' }}
            </span>
            <span class="button-arrow">→</span>
          </button>

          <p class="cta-guarantee">
            {{ currentLanguage === 'es'
              ? 'Sin compromiso. Revisamos tu caso y vemos cómo podemos ayudarte.'
              : 'No commitment. We review your case and see how we can help.'
            }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'

const { currentLanguage } = useLanguage()

const CALENDLY_URL = 'https://calendly.com/agency-skylos-solutions'

const scheduleConsultation = () => {
  window.open(CALENDLY_URL, '_blank')
}
</script>

<style scoped>
.cta-section {
  padding: var(--spacing-5xl) 0;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
  color: var(--color-white);
  position: relative;
  overflow: hidden;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
}

.cta-content {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--spacing-4xl);
  align-items: center;
}

.cta-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-5xl);
  font-weight: 700;
  line-height: 1.15;
  margin-bottom: var(--spacing-xl);
  color: var(--color-white);
}

.cta-description {
  font-size: var(--font-size-lg);
  line-height: 1.7;
  max-width: 680px;
  opacity: 0.95;
  margin-bottom: var(--spacing-2xl);
}

.cta-benefits {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  font-size: var(--font-size-base);
  font-weight: 500;
}

.benefit-icon {
  font-size: var(--font-size-xl);
}

.cta-action {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-lg);
  text-align: center;
}

.cta-button-primary {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-xl);
  font-weight: 700;
  padding: var(--spacing-xl) var(--spacing-4xl);
  background-color: var(--color-white);
  color: var(--color-primary);
  border: none;
  border-radius: var(--border-radius-xl);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-lg);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.22);
  transition: all var(--transition-normal);
}

.cta-button-primary:hover {
  transform: translateY(-3px);
  background-color: var(--color-background);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.3);
}

.button-arrow {
  font-size: var(--font-size-2xl);
  transition: transform var(--transition-normal);
}

.cta-button-primary:hover .button-arrow {
  transform: translateX(6px);
}

.cta-guarantee {
  max-width: 360px;
  font-size: var(--font-size-sm);
  line-height: 1.5;
  opacity: 0.9;
  margin: 0;
}

@media (max-width: 1024px) {
  .cta-content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .cta-description {
    margin-left: auto;
    margin-right: auto;
  }

  .cta-benefits {
    align-items: center;
  }
}

@media (max-width: 768px) {
  .cta-section {
    padding: var(--spacing-3xl) 0;
  }

  .cta-title {
    font-size: var(--font-size-3xl);
  }

  .cta-description {
    font-size: var(--font-size-base);
  }

  .cta-button-primary {
    width: 100%;
    justify-content: center;
    font-size: var(--font-size-lg);
    padding: var(--spacing-lg) var(--spacing-xl);
  }
}
</style>