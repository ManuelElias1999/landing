<template>
  <section class="process">
    <!-- Geometric Decorations -->
    <div class="geometric-decoration process-decoration-2" ref="processDecoration2">
      <img src="/Images/correct images/technology (22).png" alt="Geometric decoration">
    </div>
    
    <div class="container">
      <div class="process-header">
        <h2 class="process-title">
          {{ currentLanguage === 'es' ? 'Cómo trabajamos' : 'How we work' }}
        </h2>

        <p class="process-subtitle">
          {{
            currentLanguage === 'es'
              ? 'Nuestro enfoque combina estrategia, ejecución y resultados medibles en cada proyecto.'
              : 'Our approach combines strategy, execution, and measurable results in every project.'
          }}
        </p>
      </div>
      <div class="process-steps">
        <div class="process-step">
          <div class="step-number">01</div>
          <h3 class="step-title">
            {{ currentLanguage === 'es' ? 'Entendemos tu negocio' : 'We understand your business' }}
          </h3>

          <p class="step-description">
            {{
              currentLanguage === 'es'
                ? 'Analizamos tus procesos, objetivos y necesidades para identificar oportunidades reales de mejora.'
                : 'We analyze your processes, goals, and needs to identify real opportunities for improvement.'
            }}
          </p>
        </div>
        <div class="process-step">
          <div class="step-number">02</div>
          <h3 class="step-title">
            {{ currentLanguage === 'es' ? 'Diseñamos la solución' : 'We design the solution' }}
          </h3>

          <p class="step-description">
            {{
              currentLanguage === 'es'
                ? 'Creamos una estrategia personalizada combinando IA y Blockchain según tu caso de uso.'
                : 'We create a tailored strategy combining AI and Blockchain based on your use case.'
            }}
          </p>
        </div>
        <div class="process-step">
          <div class="step-number">03</div>
          <h3 class="step-title">
            {{ currentLanguage === 'es' ? 'Implementamos y escalamos' : 'We implement and scale' }}
          </h3>

          <p class="step-description">
            {{
              currentLanguage === 'es'
                ? 'Desarrollamos, implementamos y optimizamos la solución para generar resultados medibles.'
                : 'We build, deploy, and optimize the solution to generate measurable results.'
            }}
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

const { t, currentLanguage } = useLanguage()

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

// Template refs
const processDecoration2 = ref<HTMLElement>()

onMounted(() => {
  // Smooth floating entrance animations
  if (processDecoration2.value) {
    gsap.fromTo(processDecoration2.value, {
      opacity: 0,
      y: 30
    }, {
      opacity: 0.9,
      y: 0,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '.process',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
  }



  // Continuous organic floating animation
  gsap.to('.process .geometric-decoration', {
    y: '+=12',
    rotation: '+=3',
    duration: 4,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    stagger: {
      amount: 1.5,
      from: "random"
    }
  })

  // Subtle rotation animation
  gsap.to('.process .geometric-decoration', {
    rotation: '+=360',
    duration: 60,
    ease: "none",
    repeat: -1
  })
})
</script>

<style scoped>
.process {
  padding: var(--spacing-4xl) 0;
  background-color: var(--color-white);
  position: relative;
  overflow: hidden;
}

.process-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.process-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: var(--spacing-lg);
  letter-spacing: 0.02em;
}

.process-subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
}

.process-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-2xl);
  max-width: 1200px;
  margin: 0 auto;
}

.process-step {
  text-align: center;
  position: relative;
}

.step-number {
  display: inline-block;
  width: 60px;
  height: 60px;
  background-color: var(--color-secondary);
  color: var(--color-white);
  border-radius: 50%;
  font-family: var(--font-family-primary);
  font-size: var(--font-size-xl);
  font-weight: 700;
  line-height: 60px;
  margin-bottom: var(--spacing-lg);
}

.step-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-black);
  margin-bottom: var(--spacing-md);
  letter-spacing: 0.05em;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.step-description {
  color: var(--color-text);
  line-height: 1.6;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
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

.process-header,
.process-steps {
  position: relative;
  z-index: 20;
}

.process-decoration-2 {
  top: 5%;
  left: 5%;
  width: 280px;
  height: 280px;
  z-index: 5;
  transform: rotate(50deg);
  opacity: 0.7;
}



@media (max-width: 768px) {
  .process-title {
    font-size: var(--font-size-3xl);
  }

  .process-steps {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }

  .process-decoration-2 {
    width: 300px;
    height: 300px;
    top: -30%;
    left: -45%;
    opacity: 0.5;
  }


}
</style>