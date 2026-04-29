<template>
  <section class="services">
    <div class="container">
      <div class="services-header">
        <h2 class="services-title">{{ t('services.title') }}</h2>
        <p class="services-subtitle">
          {{ t('services.subtitle') }}
        </p>
      </div>
      
      <div class="services-grid">
        <div class="service-card">
          <div class="service-icon">
            <div class="icon-placeholder">🤖</div>
          </div>
          <h3 class="service-title">{{ t('services.customAI.title') }}</h3>
          <p class="service-description">
            {{ t('services.customAI.description') }}
          </p>
        </div>
        
        <div class="service-card">
          <div class="service-icon">
            <div class="icon-placeholder">📊</div>
          </div>
          <h3 class="service-title">{{ t('services.dataAnalytics.title') }}</h3>
          <p class="service-description">
            {{ t('services.dataAnalytics.description') }}
          </p>
        </div>
        
        <div class="service-card">
          <div class="service-icon">
            <div class="icon-placeholder">🔧</div>
          </div>
          <h3 class="service-title">{{ t('services.aiIntegration.title') }}</h3>
          <p class="service-description">
            {{ t('services.aiIntegration.description') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'

const { t } = useLanguage()

// This component is designed to be modular and expandable
// Future enhancements can include:
// - Dynamic service loading from API
// - Interactive service cards
// - Case studies and examples
// - Service-specific landing pages
</script>

<style scoped>
.services {
  padding: var(--spacing-4xl) 0;
  background-color: var(--color-background);
}

.services-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.services-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: var(--spacing-lg);
}

.services-subtitle {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
  line-height: var(--line-height-relaxed);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-xl);
  max-width: 1200px;
  margin: 0 auto;
}

.service-card {
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-200);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-2xl);
  text-align: center;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-sm);
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-secondary);
}

.service-icon {
  margin-bottom: var(--spacing-lg);
}

.icon-placeholder {
  font-size: var(--font-size-5xl);
  line-height: 1;
  margin-bottom: var(--spacing-md);
}

.service-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
}

.service-description {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  color: var(--color-text-light);
  line-height: var(--line-height-relaxed);
}

@media (max-width: 768px) {
  .services {
    padding: var(--spacing-3xl) 0;
  }
  
  .services-title {
    font-size: var(--font-size-3xl);
  }
  
  .services-subtitle {
    font-size: var(--font-size-base);
  }
  
  .services-grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
  
  .service-card {
    padding: var(--spacing-xl);
  }
}
</style>