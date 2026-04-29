<template>
  <section class="cta-section">
    <!-- Geometric Decorations -->
    <div class="geometric-decoration cta-decoration-1" ref="ctaDecoration1">
      <img src="/Images/correct images/technology (16).png" alt="Geometric decoration">
    </div>
    <div class="geometric-decoration cta-decoration-2" ref="ctaDecoration2">
      <img src="/Images/correct images/technology (17).png" alt="Geometric decoration">
    </div>
    
    <div class="container">
      <div class="cta-content">
        <div class="cta-text">
          <h2 class="cta-title">{{ t('callToAction.title') }}</h2>
          <p class="cta-description">
            {{ t('callToAction.description') }}
          </p>
          <div class="cta-benefits">
            <div class="benefit-item">
              <span class="benefit-icon">⚡</span>
              <span class="benefit-text">{{ t('callToAction.benefits.consultation') }}</span>
            </div>
            <div class="benefit-item">
              <span class="benefit-icon">🎯</span>
              <span class="benefit-text">{{ t('callToAction.benefits.strategy') }}</span>
            </div>
            <div class="benefit-item">
              <span class="benefit-icon">🚀</span>
              <span class="benefit-text">{{ t('callToAction.benefits.timeline') }}</span>
            </div>
          </div>
        </div>
        
        <div class="cta-action">
          <button class="cta-button-primary" @click="scheduleConsultation">
            <span class="button-text">{{ t('callToAction.button') }}</span>
            <span class="button-arrow">→</span>
          </button>
          <p class="cta-guarantee">
            <span class="guarantee-icon">🔒</span>
            {{ t('callToAction.guarantee') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/composables/useLanguage'

const { t } = useLanguage()

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

// Template refs
const ctaDecoration1 = ref<HTMLElement>()
const ctaDecoration2 = ref<HTMLElement>()

// Methods
const scheduleConsultation = () => {
  // This would integrate with your scheduling system
  alert('Scheduling system would be integrated here')
}

onMounted(() => {
  // Modern floating entrance animations
  const ctaDecorations = [ctaDecoration1, ctaDecoration2]
  
  ctaDecorations.forEach((decoration, index) => {
    if (decoration.value) {
      gsap.fromTo(decoration.value, {
        opacity: 0,
        y: 22 + (index * 8)
      }, {
        opacity: 0.9,
        y: 0,
        duration: 1.0 + (index * 0.15),
        delay: index * 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: '.cta-section',
          start: 'top 75%',
          end: 'bottom 25%',
          toggleActions: 'play none none reverse'
        }
      })
    }
  })

  // Organic floating patterns
  gsap.to('.cta-section .geometric-decoration:nth-child(1)', {
    y: '+=16',
    x: '+=5',
    rotation: '+=6',
    duration: 4.6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  })

  gsap.to('.cta-section .geometric-decoration:nth-child(2)', {
    y: '+=14',
    x: '-=7',
    rotation: '-=4',
    duration: 5.2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.3
  })

  gsap.to('.cta-section .geometric-decoration:nth-child(3)', {
    y: '+=18',
    x: '+=3',
    rotation: '+=8',
    duration: 4.1,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 0.7
  })

  // Slow rotation
  gsap.to('.cta-section .geometric-decoration', {
    rotation: '+=360',
    duration: 65,
    ease: "none",
    repeat: -1,
    stagger: 12
  })

  // Button hover animation setup
  const ctaButton = document.querySelector('.cta-button-primary')
  if (ctaButton) {
    ctaButton.addEventListener('mouseenter', () => {
      gsap.to('.button-arrow', {
        x: 5,
        duration: 0.3,
        ease: "power2.out"
      })
    })
    
    ctaButton.addEventListener('mouseleave', () => {
      gsap.to('.button-arrow', {
        x: 0,
        duration: 0.3,
        ease: "power2.out"
      })
    })
  }
})
</script>

<style scoped>
.cta-section {
  padding: var(--spacing-5xl) 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
  color: var(--color-white);
}

.cta-content {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--spacing-4xl);
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 20;
}

.cta-text {
  max-width: 600px;
}

.cta-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-5xl);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--spacing-xl);
  color: var(--color-white);
}

.cta-description {
  font-size: var(--font-size-lg);
  line-height: 1.6;
  margin-bottom: var(--spacing-2xl);
  opacity: 0.95;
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
}

.benefit-icon {
  font-size: var(--font-size-xl);
  width: 32px;
  text-align: center;
}

.benefit-text {
  font-size: var(--font-size-base);
  font-weight: 500;
}

.cta-action {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-lg);
}

.cta-button-primary {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  padding: var(--spacing-3xl) var(--spacing-5xl);
  background-color: var(--color-white);
  color: var(--color-primary);
  border: 3px solid var(--color-white);
  border-radius: var(--border-radius-xl);
  cursor: pointer;
  transition: all var(--transition-normal);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xl);
  min-height: 5.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
}

.cta-button-primary::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.cta-button-primary:hover::before {
  left: 100%;
}

.cta-button-primary:hover {
  background-color: var(--color-secondary);
  color: var(--color-white);
  border-color: var(--color-secondary);
  transform: translateY(-2px);
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.3);
}

.button-text {
  font-weight: 600;
}

.button-arrow {
  font-size: var(--font-size-xl);
  font-weight: bold;
  transition: transform var(--transition-normal);
}

.cta-guarantee {
  font-size: var(--font-size-sm);
  opacity: 0.9;
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin: 0;
}

.guarantee-icon {
  font-size: var(--font-size-base);
}

/* Geometric Decorations */
.geometric-decoration {
  position: absolute;
  pointer-events: none;
  z-index: 15;
  opacity: 0.9;
  filter: drop-shadow(0 4px 16px rgba(0, 0, 0, 0.15));
  will-change: transform;
}

.geometric-decoration img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: brightness(1.2) contrast(1.3) saturate(1.1);
}

.cta-decoration-1 {
  top: 15%;
  right: 15%;
  width: 250px;
  height: 250px;
  z-index: 15;
  transform: rotate(15deg);
}

.cta-decoration-2 {
  bottom: 20%;
  left: 15%;
  width: 230px;
  height: 230px;
  z-index: 15;
  transform: rotate(-25deg);
}

.cta-decoration-3 {
  top: 60%;
  right: 25%;
  width: 180px;
  height: 180px;
  z-index: 15;
  transform: rotate(35deg);
}

@media (max-width: 1024px) {
  .cta-content {
    grid-template-columns: 1fr;
    gap: var(--spacing-2xl);
    text-align: center;
  }

  .cta-title {
    font-size: var(--font-size-4xl);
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

  .cta-benefits {
    gap: var(--spacing-sm);
  }

  .benefit-text {
    font-size: var(--font-size-sm);
  }

  .cta-button-primary {
    padding: var(--spacing-xl) var(--spacing-3xl);
    font-size: var(--font-size-lg);
    min-height: 4.5rem;
  }

  .cta-decoration-1 {
    width: 160px;
    height: 160px;
    top: 10%;
    right: 10%;
  }

  .cta-decoration-2 {
    width: 140px;
    height: 140px;
    bottom: 15%;
    left: 10%;
  }

  .cta-decoration-3 {
    width: 100px;
    height: 100px;
    right: 20%;
    top: 55%;
  }
}
</style>