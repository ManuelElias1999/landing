<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <div class="header-brand">
          <router-link to="/" class="brand-link">
            <h1 class="brand-text">Skylos</h1>
          </router-link>
        </div>
        <div class="header-center">
          <LanguageToggle />
        </div>
        <nav class="header-nav">
          <div class="cta-button-container">
            <button class="cta-button" @click="handleCtaClick">
              <span class="cta-text-full">{{ ctaText }}</span>
              <span class="cta-text-short">{{ ctaTextShort }}</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
    <LeadCaptureModal
      :is-open="isModalOpen"
      source="Header CTA"
      @close="isModalOpen = false"
      @submit="handleLeadSubmit"
    />
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import LanguageToggle from './LanguageToggle.vue'
import { useLanguage } from '@/composables/useLanguage'
import LeadCaptureModal from './popups/LeadCaptureModal.vue'

const { t, currentLanguage } = useLanguage()

const CALENDLY_URL = 'https://calendly.com/agency-skylos-solutions'
const isModalOpen = ref(false)

const ctaText = computed(() =>
  currentLanguage.value === 'es'
    ? 'Automatiza tu empresa'
    : 'Automate your business'
)

const ctaTextShort = computed(() =>
  currentLanguage.value === 'es'
    ? 'Consulta'
    : 'Consult'
)

const handleCtaClick = () => {
  isModalOpen.value = true
}

const handleLeadSubmit = (data: any) => {
  isModalOpen.value = false
  const message = `I am interested in automating my business processes using AI and Blockchain.
  
Name: ${data.name}
Email: ${data.email}
Business Niche: ${data.businessNiche}`
  
  const url = `${CALENDLY_URL}?a1=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}
</script>

<style scoped>
.header {
  position: sticky;
  top: var(--spacing-md);
  z-index: 50;
  background-color: rgba(255, 255, 255, 0.75); /* Increased transparency for glass effect */
  backdrop-filter: blur(20px) saturate(180%); /* Stronger blur for Big Sur glass */
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.5);
  margin: 0 var(--spacing-md); /* Floating margin */
  border-radius: var(--border-radius-full); /* Pill shape */
  box-shadow: var(--shadow-md); /* Floating shadow */
  transition: all var(--transition-normal);
}

.container {
  max-width: 100%; /* Allow container to fill the capsule */
  padding: 0 var(--spacing-xl); /* Internal padding for the pill */
}

/* On specific scroll or state, we might want to reduce the float, but for now fixed float is fine */

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm) 0; /* Reduced padding for sleeker look */
  min-height: 4rem;
}

.header-brand {
  flex-shrink: 0;
}

.header-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.brand-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.brand-link:hover {
  color: var(--color-secondary);
}

.brand-text {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin: 0;
  transition: color var(--transition-fast);
}

.header-nav {
  flex-shrink: 0;
}

.cta-button-container {
  display: flex;
  align-items: center;
}

.cta-button {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  font-weight: 600;
  padding: var(--spacing-md) var(--spacing-xl);
  border-radius: var(--border-radius-full); /* Fully rounded buttons */
  border: none; /* Removed border specifically for cleaner look */
  background-color: var(--color-secondary);
  color: var(--color-white);
  cursor: pointer;
  transition: all var(--transition-normal);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-sm);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3); /* Colored shadow */
  position: relative;
  overflow: hidden;
}

.cta-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.6s ease;
}

.cta-button:hover::before {
  left: 100%;
}

.cta-button:hover {
  background-color: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(44, 62, 80, 0.25);
}

.cta-button:active {
  transform: translateY(0);
  transition: all 0.1s ease-out;
}

.cta-text-short {
  display: none;
}

@media (max-width: 768px) {
  .header {
    margin: var(--spacing-sm); /* Smaller margin on mobile */
    border-radius: var(--border-radius-xl); /* Slightly less round on very small screens if needed, but keeping pill is nice */
  }
  
  .container {
    padding: 0 var(--spacing-md);
  }

  .cta-text-full {
    display: none;
  }
  
  .cta-text-short {
    display: inline;
  }
  
  .header-content {
    min-height: 3.5rem; /* More compact on mobile */
  }
  
  .brand-text {
    font-size: var(--font-size-xl);
  }

  .cta-button {
    font-size: var(--font-size-sm);
    padding: var(--spacing-sm) var(--spacing-lg);
  }
}

@media (max-width: 640px) {
  /* On very small phones, we might want it full width again, but let's try floating first as requested */
  
  .header-center {
    flex: 0;
    margin: 0 var(--spacing-xs);
  }
  
  /* Hide text purely for icon if needed, but current design keeps short text */
}
</style>