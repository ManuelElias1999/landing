<template>
  <section class="services">
    <!-- Geometric Decorations -->
    <div class="geometric-decoration services-decoration-1" ref="servicesDecoration1">
      <img src="/Images/correct images/technology (4).png" alt="Geometric decoration">
    </div>
    <div class="geometric-decoration services-decoration-2" ref="servicesDecoration2">
      <img src="/Images/correct images/technology (5).png" alt="Geometric decoration">
    </div>
    
    <div class="container">
      <div class="services-header">
        <h2 class="services-title">{{ t('services.title') }}</h2>
        <p class="services-subtitle">
          {{ t('services.subtitle') }}
        </p>
      </div>

      <div class="services-grid">
        <div class="service-card">
          <div class="service-icon">🤖</div>
          <h3 class="service-title">{{ t('services.customAI.title') }}</h3>
          <p class="service-description">
            {{ t('services.customAI.description') }}
          </p>
        </div>

        <div class="service-card">
          <div class="service-icon">📊</div>
          <h3 class="service-title">{{ t('services.dataAnalytics.title') }}</h3>
          <p class="service-description">
            {{ t('services.dataAnalytics.description') }}
          </p>
        </div>

        <div class="service-card">
          <div class="service-icon">🔧</div>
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
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { useLanguage } from '@/composables/useLanguage'

const { t } = useLanguage()
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

// Template refs
const servicesDecoration1 = ref<HTMLElement>()
const servicesDecoration2 = ref<HTMLElement>()

onMounted(() => {
  // Modern floating entrance animations
  const decorations = [servicesDecoration1, servicesDecoration2]
  
  decorations.forEach((decoration, index) => {
    if (decoration.value) {
      gsap.fromTo(decoration.value, {
        opacity: 0,
        y: 25 + (index * 8)
      }, {
        opacity: 0.9,
        y: 0,
        duration: 1.1 + (index * 0.15),
        delay: index * 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: '.services',
          start: 'top 75%',
          end: 'bottom 25%',
          toggleActions: 'play none none reverse'
        }
      })
    }
  })

  // Enhanced floating patterns with more movement
  gsap.to('.services .geometric-decoration:nth-child(1)', {
    y: '+=22',
    x: '+=12',
    rotation: '+=7',
    duration: 6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  })

  gsap.to('.services .geometric-decoration:nth-child(2)', {
    y: '+=26',
    x: '-=14',
    rotation: '-=8',
    duration: 7.5,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 2
  })

  // Additional orbital floating motion
  gsap.to('.services .geometric-decoration:nth-child(1)', {
    motionPath: {
      path: "M0,0 Q15,12 0,24 Q-15,12 0,0",
      autoRotate: false,
    },
    duration: 10,
    ease: "none",
    repeat: -1,
    yoyo: true,
    delay: 1
  })

  gsap.to('.services .geometric-decoration:nth-child(2)', {
    motionPath: {
      path: "M0,0 Q-12,18 0,28 Q12,18 0,0",
      autoRotate: false,
    },
    duration: 11,
    ease: "none",
    repeat: -1,
    yoyo: true,
    delay: 0.5
  })

  // Slower rotation
  gsap.to('.services .geometric-decoration', {
    rotation: '+=360',
    duration: 90,
    ease: "none",
    repeat: -1,
    stagger: 20
  })
})
</script>

<style scoped>
.services {
  padding: var(--spacing-4xl) 0;
  background-color: var(--color-background);
  position: relative;
  overflow: hidden;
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
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: var(--spacing-lg);
}

.services-subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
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
  font-size: var(--font-size-5xl);
  margin-bottom: var(--spacing-lg);
}

.service-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
}

.service-description {
  color: var(--color-text-light);
  line-height: 1.6;
}

/* Geometric Decorations */
.geometric-decoration {
  position: absolute;
  pointer-events: none;
  z-index: 15;
  opacity: 0.9;
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.15));
  will-change: transform;
}

.geometric-decoration img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: brightness(1.2) contrast(1.2) saturate(1.1);
}

.services-header,
.services-grid {
  position: relative;
  z-index: 20;
}

.services-decoration-1 {
  top: 10%;
  right: 10%;
  width: 350px;
  height: 350px;
  z-index: 15;
  transform: rotate(-20deg);
}

.services-decoration-2 {
  bottom: 10%;
  left: 10%;
  width: 320px;
  height: 320px;
  z-index: 15;
  transform: rotate(30deg);
}



@media (max-width: 768px) {
  .services-title {
    font-size: var(--font-size-3xl);
  }

  .services-grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }

  .services-decoration-1 {
    width: 450px;
    height: 450px;
    top: -20%;
    right: -40%;
  }

  .services-decoration-2 {
    width: 400px;
    height: 400px;
    bottom: -25%;
    left: -45%;
  }

  .services-decoration-3 {
    width: 300px;
    height: 300px;
    left: 45%;
  }
}
</style>