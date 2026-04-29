<template>
  <section class="about">
    <!-- Geometric Decorations -->
    <div class="geometric-decoration about-decoration-1" ref="aboutDecoration1">
      <img src="/Images/correct images/technology (15).png" alt="Geometric decoration">
    </div>
    <div class="geometric-decoration about-decoration-2" ref="aboutDecoration2">
      <img src="/Images/correct images/technology (16).png" alt="Geometric decoration">
    </div>
    
    <div class="container">
      <div class="about-content">
        <div class="about-text">
          <h2 class="about-title">{{ t('about.title') }}</h2>
          <p class="about-description">
            {{ t('about.description') }}
          </p>
          <div class="about-stats">
            <div class="stat">
              <span class="stat-number">100%</span>
              <span class="stat-label">{{ t('about.stats.satisfaction') }}</span>
            </div>
            <div class="stat">
              <span class="stat-number">24/7</span>
              <span class="stat-label">{{ t('about.stats.support') }}</span>
            </div>
          </div>
        </div>
        <div class="about-visual">
          <div class="geometric-shape"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Technology Section -->
  <section class="technology">
    <!-- Geometric Decorations -->
    <div class="geometric-decoration technology-decoration-1" ref="technologyDecoration1">
      <img src="/Images/correct images/technology (17).png" alt="Geometric decoration">
    </div>
    
    <div class="container">
      <div class="technology-header">
        <h2 class="technology-title">{{ t('technology.title') }}</h2>
        <p class="technology-subtitle">
          {{ t('technology.subtitle') }}
        </p>
      </div>
      <div class="technology-grid">
        <div class="tech-item">
          <div class="tech-icon">🧠</div>
          <h3>{{ t('technology.items.ml.title') }}</h3>
          <p>{{ t('technology.items.ml.description') }}</p>
        </div>
        <div class="tech-item">
          <div class="tech-icon">💬</div>
          <h3>{{ t('technology.items.nlp.title') }}</h3>
          <p>{{ t('technology.items.nlp.description') }}</p>
        </div>
        <div class="tech-item">
          <div class="tech-icon">👁️</div>
          <h3>{{ t('technology.items.vision.title') }}</h3>
          <p>{{ t('technology.items.vision.description') }}</p>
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
const aboutDecoration1 = ref<HTMLElement>()
const aboutDecoration2 = ref<HTMLElement>()
const technologyDecoration1 = ref<HTMLElement>()

onMounted(() => {
  // Modern floating entrance animations for About section
  const aboutDecorations = [aboutDecoration1, aboutDecoration2]
  
  aboutDecorations.forEach((decoration, index) => {
    if (decoration.value) {
      gsap.fromTo(decoration.value, {
        opacity: 0,
        y: 20 + (index * 12)
      }, {
        opacity: 0.9,
        y: 0,
        duration: 1.1 + (index * 0.2),
        delay: index * 0.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: '.about',
          start: 'top 75%',
          end: 'bottom 25%',
          toggleActions: 'play none none reverse'
        }
      })
    }
  })

  // Modern floating entrance animations for Technology section
  const techDecorations = [technologyDecoration1]
  
  techDecorations.forEach((decoration, index) => {
    if (decoration.value) {
      gsap.fromTo(decoration.value, {
        opacity: 0,
        y: 18 + (index * 10)
      }, {
        opacity: 0.9,
        y: 0,
        duration: 1.0 + (index * 0.18),
        delay: index * 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: '.technology',
          start: 'top 75%',
          end: 'bottom 25%',
          toggleActions: 'play none none reverse'
        }
      })
    }
  })

  // Enhanced floating patterns for About section
  gsap.to('.about .geometric-decoration:nth-child(1)', {
    y: '+=20',
    x: '+=13',
    rotation: '+=6',
    duration: 6.5,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  })

  gsap.to('.about .geometric-decoration:nth-child(2)', {
    y: '+=24',
    x: '-=10',
    rotation: '-=9',
    duration: 7.8,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.8
  })

  // Enhanced floating patterns for Technology section
  gsap.to('.technology .geometric-decoration:nth-child(1)', {
    y: '+=22',
    x: '+=11',
    rotation: '+=7',
    duration: 6.2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 0.8
  })

  // Additional floating motion paths for About section
  gsap.to('.about .geometric-decoration:nth-child(1)', {
    motionPath: {
      path: "M0,0 Q18,14 0,28 Q-18,14 0,0",
      autoRotate: false,
    },
    duration: 13,
    ease: "none",
    repeat: -1,
    yoyo: true,
    delay: 0.5
  })

  gsap.to('.about .geometric-decoration:nth-child(2)', {
    motionPath: {
      path: "M0,0 Q-16,20 0,32 Q16,20 0,0",
      autoRotate: false,
    },
    duration: 15,
    ease: "none",
    repeat: -1,
    yoyo: true,
    delay: 2.5
  })

  // Additional floating motion for Technology section
  gsap.to('.technology .geometric-decoration:nth-child(1)', {
    motionPath: {
      path: "M0,0 Q14,16 0,26 Q-14,16 0,0",
      autoRotate: false,
    },
    duration: 11.5,
    ease: "none",
    repeat: -1,
    yoyo: true,
    delay: 1.2
  })

  // Slower rotation
  gsap.to('.about .geometric-decoration, .technology .geometric-decoration', {
    rotation: '+=360',
    duration: 95,
    ease: "none",
    repeat: -1,
    stagger: 22
  })
})
</script>

<style scoped>
.about {
  padding: var(--spacing-4xl) 0;
  background-color: var(--color-white);
  position: relative;
  overflow: hidden;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-4xl);
  align-items: center;
}

.about-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: var(--spacing-xl);
  letter-spacing: 0.02em;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 25;
}

.about-description {
  font-size: var(--font-size-lg);
  color: var(--color-text);
  line-height: 1.7;
  margin-bottom: var(--spacing-2xl);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  font-weight: 500;
  position: relative;
  z-index: 25;
}

.about-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-xl);
  position: relative;
  z-index: 25;
}

.stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-family: var(--font-family-primary);
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-secondary);
  margin-bottom: var(--spacing-sm);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--color-text);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.about-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
}

.geometric-shape {
  width: 300px;
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  transform: perspective(1000px) rotateY(-15deg) rotateX(10deg);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  position: relative;
}

.geometric-shape::before {
  content: '';
  position: absolute;
  top: -10px;
  left: -10px;
  right: -10px;
  bottom: -10px;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%);
  border-radius: 25px;
  z-index: -1;
}

.technology {
  padding: var(--spacing-4xl) 0;
  background-color: var(--color-background);
  position: relative;
  overflow: hidden;
}

.technology-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.technology-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: var(--spacing-lg);
  letter-spacing: 0.02em;
}

.technology-subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
}

.technology-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-xl);
  max-width: 1000px;
  margin: 0 auto;
}

.tech-item {
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-200);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-2xl);
  text-align: center;
  transition: all var(--transition-normal);
  box-shadow: var(--shadow-sm);
}

.tech-item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-secondary);
}

.tech-icon {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-lg);
}

.tech-item h3 {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
}

.tech-item p {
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

.about-content,
.technology-header,
.technology-grid {
  position: relative;
  z-index: 20;
}

.about-decoration-1 {
  top: -15%;
  left: -20%;
  width: 350px;
  height: 350px;
  z-index: 5;
  transform: rotate(45deg);
  opacity: 0.6;
}

.about-decoration-2 {
  bottom: -15%;
  right: -20%;
  width: 320px;
  height: 320px;
  z-index: 5;
  transform: rotate(-35deg);
  opacity: 0.6;
}

.technology-decoration-1 {
  top: 15%;
  left: 15%;
  width: 340px;
  height: 340px;
  z-index: 15;
  transform: rotate(-25deg);
}



@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: var(--spacing-2xl);
    text-align: center;
  }

  .about-stats {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }

  .about-title,
  .technology-title {
    font-size: var(--font-size-3xl);
  }

  .technology-grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }

  .geometric-shape {
    width: 250px;
    height: 150px;
  }

  .about-decoration-1 {
    width: 400px;
    height: 400px;
    top: -35%;
    left: -50%;
    opacity: 0.4;
  }

  .about-decoration-2 {
    width: 350px;
    height: 350px;
    bottom: -35%;
    right: -50%;
    opacity: 0.4;
  }

  .technology-decoration-1 {
    width: 500px;
    height: 500px;
    top: -25%;
    left: -45%;
  }




}
</style>