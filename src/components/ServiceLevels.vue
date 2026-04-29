<template>
  <section class="service-levels">
    <div class="container">
      <div class="header">
        <h2 class="title">{{ t('serviceLevels.title') }}</h2>
        <!-- Optional toggle could go here if implemented -->
      </div>

      <div class="cards-grid">
        <!-- Essential Agent -->
        <div class="level-card">
          <div class="card-header">
            <h3 class="card-title">{{ t('serviceLevels.levels.essential.title') }}</h3>
            <div class="pricing-structure">
              <div class="price-line">
                <span class="price-label">{{ t('serviceLevels.levels.essential.developmentLabel') }}</span>
                <div class="price-container">
                  <span class="amount">{{ t('serviceLevels.levels.essential.developmentPrice') }}</span>
                </div>
              </div>
              <div class="price-line monthly">
                <span class="price-label">{{ t('serviceLevels.levels.essential.monthlyLabel') }}</span>
                <div class="price-container">
                  <span class="amount">{{ t('serviceLevels.levels.essential.monthlyPrice') }}</span>
                </div>
              </div>
            </div>
            <p class="card-description">
              {{ t('serviceLevels.levels.essential.description') }}
            </p>
          </div>
          
          <button class="cta-button" @click="openLeadModal('Essential Agent')">{{ t('serviceLevels.levels.essential.buttonText') }}</button>

          <div class="features-list">
            <div class="feature-title">FEATURES</div>
            <ul>
              <li v-for="(feature, index) in t('serviceLevels.levels.essential.features')" :key="index">
                <span class="check-icon">✓</span>
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>

        <!-- Process Optimizer (Highlighted) -->
        <div class="level-card highlighted">
          <div class="popular-tag">Popular</div>
          <div class="card-header">
            <h3 class="card-title">{{ t('serviceLevels.levels.optimizer.title') }}</h3>
            <div class="pricing-structure">
              <div class="price-line">
                <span class="price-label">{{ t('serviceLevels.levels.optimizer.developmentLabel') }}</span>
                <div class="price-container">
                  <span class="amount">{{ t('serviceLevels.levels.optimizer.developmentPrice') }}</span>
                </div>
              </div>
              <div class="price-line monthly">
                <span class="price-label">{{ t('serviceLevels.levels.optimizer.monthlyLabel') }}</span>
                <div class="price-container">
                  <span class="amount">{{ t('serviceLevels.levels.optimizer.monthlyPrice') }}</span>
                </div>
              </div>
            </div>
            <p class="card-description">
              {{ t('serviceLevels.levels.optimizer.description') }}
            </p>
          </div>
          
          <button class="cta-button primary" @click="openLeadModal('Process Optimizer')">{{ t('serviceLevels.levels.optimizer.buttonText') }}</button>

          <div class="features-list">
            <div class="feature-title">FEATURES</div>
            <ul>
              <li v-for="(feature, index) in t('serviceLevels.levels.optimizer.features')" :key="index">
                <span class="check-icon">✓</span>
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>

        <!-- Strategic Integrator -->
        <div class="level-card">
          <div class="card-header">
            <h3 class="card-title">{{ t('serviceLevels.levels.strategic.title') }}</h3>
            <div class="pricing-structure">
              <div class="price-line">
                <span class="price-label">{{ t('serviceLevels.levels.strategic.developmentLabel') }}</span>
                <div class="price-container">
                  <span class="amount">{{ t('serviceLevels.levels.strategic.developmentPrice') }}</span>
                </div>
              </div>
              <div class="price-line monthly">
                <span class="price-label">{{ t('serviceLevels.levels.strategic.monthlyLabel') }}</span>
                <div class="price-container">
                  <span class="amount">{{ t('serviceLevels.levels.strategic.monthlyPrice') }}</span>
                </div>
              </div>
            </div>
            <p class="card-description">
              {{ t('serviceLevels.levels.strategic.description') }}
            </p>
          </div>
          
          <button class="cta-button" @click="openLeadModal('Strategic Integrator')">{{ t('serviceLevels.levels.strategic.buttonText') }}</button>

          <div class="features-list">
            <div class="feature-title">FEATURES</div>
            <ul>
              <li v-for="(feature, index) in t('serviceLevels.levels.strategic.features')" :key="index">
                <span class="check-icon">✓</span>
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <!-- Pricing Note -->
      <div class="pricing-note">
        <p>{{ t('serviceLevels.pricingNote') }}</p>
      </div>
      
      <!-- Logo strip at bottom -->
      <div class="logo-strip">
        <!-- Add logos here if needed, or leave as placeholder for now -->
      </div>
    </div>
    <LeadCaptureModal
      :is-open="isModalOpen"
      :package-name="selectedPackage"
      source="Service Levels"
      @close="isModalOpen = false"
      @submit="handleLeadSubmit"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import LeadCaptureModal from './popups/LeadCaptureModal.vue'

const { t } = useLanguage()

const CALENDLY_URL = 'https://calendly.com/agency-skylos-solutions'
const isModalOpen = ref(false)
const selectedPackage = ref('')

const openLeadModal = (packageName: string) => {
  selectedPackage.value = packageName
  isModalOpen.value = true
}

const handleLeadSubmit = (data: any) => {
  isModalOpen.value = false
  const message = `I am interested in the ${selectedPackage.value} package.
  
Name: ${data.name}
Email: ${data.email}
Business Niche: ${data.businessNiche}`
  
  const url = `${CALENDLY_URL}?a1=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}
</script>

<style scoped>
.service-levels {
  background-color: var(--color-background); /* Matches site background */
  padding: var(--spacing-4xl) 0;
  color: var(--color-text);
  font-family: var(--font-family-secondary);
}

.header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.title {
  font-family: var(--font-family-primary);
  font-size: 4.5rem; /* Match Hero */
  font-weight: 700; /* Match Hero */
  margin-bottom: var(--spacing-xl); /* Match Hero */
  color: var(--color-primary);
  line-height: 1.2; /* Match Hero */
  text-transform: uppercase; /* Match Hero reference */
}

.subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
  line-height: 1.6;
  margin-bottom: var(--spacing-2xl);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-xl);
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
  align-items: flex-start;
}

/* Glassmorphic pricing cards */
.level-card {
  background: rgba(255, 255, 255, 0.65); /* Translucent glass */
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: var(--border-radius-2xl); /* Big Sur Squircle */
  padding: 32px;
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 
    0 10px 30px -10px rgba(0, 0, 0, 0.05),
    0 0 0 1px rgba(255, 255, 255, 0.5) inset; /* Inner light glow */
  cursor: pointer;
  overflow: hidden;
}

.level-card:hover {
  transform: translateY(-12px) scale(1.02);
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(255, 255, 255, 0.8) inset;
  background: rgba(255, 255, 255, 0.75);
  border-color: rgba(255, 255, 255, 0.8);
}

.level-card.highlighted {
  background: rgba(255, 255, 255, 0.8); /* Slightly more opaque for prominence */
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 
    0 20px 40px -5px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(255, 255, 255, 0.6) inset;
  transform: scale(1.05); /* Default scale for highlighted */
  z-index: 10;
}

.level-card.highlighted:hover {
  transform: translateY(-12px) scale(1.07);
  box-shadow: 
    0 30px 60px -15px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.9) inset;
}

.popular-tag {
  position: absolute;
  top: 20px;
  right: 20px;
  background: linear-gradient(135deg, var(--color-primary), #34495e);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 9999px;
  text-transform: uppercase;
  box-shadow: 0 4px 10px rgba(44, 62, 80, 0.2);
  letter-spacing: 0.5px;
}

.pricing-structure {
  margin-bottom: 24px;
  background: rgba(255, 255, 255, 0.5); /* Inner glass panel */
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.price-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  min-height: 48px;
}

.price-line:not(.monthly) {
  border-bottom: 1px solid rgba(0, 0, 0, 0.06); /* Softer divider */
  padding-bottom: 16px;
}

.cta-button {
  width: 100%;
  padding: 14px 24px;
  background: var(--color-primary); /* Fallback */
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: var(--color-white);
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 32px;
  font-family: var(--font-family-secondary);
  box-shadow: 0 4px 6px rgba(44, 62, 80, 0.1);
  letter-spacing: 0.02em;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 15px rgba(44, 62, 80, 0.2);
  filter: brightness(1.1);
}

.cta-button.primary {
  background: linear-gradient(135deg, var(--color-secondary), #2980b9);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}

.cta-button.primary:hover {
  box-shadow: 0 8px 20px rgba(52, 152, 219, 0.4);
}

.check-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #d1fae5, #a7f3d0);
  color: #059669;
  border-radius: 50%;
  font-size: 14px;
  margin-right: 12px;
  flex-shrink: 0;
  box-shadow: 0 2px 4px rgba(5, 150, 105, 0.1);
}


/* Removed specific adjustments for highlighted card check-icon to keep them green */

.pricing-note {
  text-align: center;
  margin-top: var(--spacing-3xl);
  padding: 0 var(--spacing-md);
}

.pricing-note p {
  font-size: 0.875rem;
  color: var(--color-text-light);
  font-style: italic;
  opacity: 0.8;
}

@media (max-width: 768px) {
  .title {
    font-size: 2.5rem;
  }
  
  .cards-grid {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--spacing-md);
    padding: var(--spacing-md) 0 var(--spacing-xl);
    -webkit-overflow-scrolling: touch;
    
    /* Hide scrollbar */
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  
  .cards-grid::-webkit-scrollbar {
    display: none;
  }

  .level-card {
    min-width: 85%;
    scroll-snap-align: center;
    margin-right: 0;
  }
  
  .level-card.highlighted {
    transform: none;
    z-index: 1; /* Reset z-index */
  }
}
</style>
