<template>
  <section class="personalized-services-grid" ref="sectionRef">
    <div class="container">
      <div class="section-header">
        <h2 class="section-headline">
          {{ currentLanguage === 'es' ? 'Áreas de especialización' : 'Areas of Expertise' }}
        </h2>
      </div>
      
      <div class="services-grid" ref="gridRef">
        <article 
          v-for="service in services" 
          :key="service.id"
          class="service-card"
          :class="`service-card--${service.id}`"
          tabindex="0"
          role="button"
          :aria-label="`Learn more about ${service.title}`"
          @click="handleServiceClick(service)"
          @keydown.enter="handleServiceClick(service)"
          @keydown.space.prevent="handleServiceClick(service)"
        >
          <div class="service-icon">
            <div 
              class="icon-container" 
              :style="{ color: service.iconColor }"
              :aria-label="getIconAriaLabel(service)"
              role="img"
            >
              <component 
                :is="getServiceIcon(service.icon)" 
                class="service-svg-icon"
                :aria-hidden="true"
              />
            </div>
          </div>
          
          <div class="service-content">
            <h3 class="service-title">
              <span v-html="getHighlightedTitle(service)"></span>
            </h3>
            <p class="service-description">{{ service.description }}</p>
          </div>
        </article>
      </div>
    </div>
    <LeadCaptureModal
      :is-open="isModalOpen"
      :package-name="selectedService"
      source="Services Grid"
      @close="isModalOpen = false"
      @submit="handleLeadSubmit"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, defineComponent, h } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import LeadCaptureModal from './popups/LeadCaptureModal.vue'

const { t, currentLanguage } = useLanguage()

const CALENDLY_URL = 'https://calendly.com/agency-skylos-solutions'
const isModalOpen = ref(false)
const selectedService = ref('')

// TypeScript interfaces
interface ServiceItem {
  id: string
  title: string
  highlightedWord: string
  highlightColor: string
  description: string
  icon: string
  iconColor: string
  gridArea?: string
}

interface GridAnimationConfig {
  staggerDelay: number
  entranceAnimation: {
    from: { opacity: number; y: number; scale: number }
    to: { opacity: number; y: number; scale: number }
    duration: number
    ease: string
  }
}

interface ResponsiveBreakpoints {
  mobile: number
  tablet: number
  desktop: number
}

// Template refs
const sectionRef = ref<HTMLElement>()
const gridRef = ref<HTMLElement>()

// SVG Icon Components
const AutomationIcon = defineComponent({
  name: 'AutomationIcon',
  setup() {
    return () => h('svg', {
      width: '52',
      height: '52',
      viewBox: '0 0 52 52',
      fill: 'none',
      xmlns: 'http://www.w3.org/2000/svg',
      focusable: 'false'
    }, [
      h('path', {
        d: 'M26 4.33334C14.4 4.33334 5 13.7333 5 25.3333C5 36.9333 14.4 46.3333 26 46.3333C37.6 46.3333 47 36.9333 47 25.3333C47 13.7333 37.6 4.33334 26 4.33334ZM26 41.1667C17.2667 41.1667 10.1667 34.0667 10.1667 25.3333C10.1667 16.6 17.2667 9.50001 26 9.50001C34.7333 9.50001 41.8333 16.6 41.8333 25.3333C41.8333 34.0667 34.7333 41.1667 26 41.1667Z',
        fill: 'currentColor',
        opacity: '0.3'
      }),
      h('path', {
        d: 'M32.5 19.5L23.8333 28.1667L19.5 23.8333L16.25 27.0833L23.8333 34.6667L35.75 22.75L32.5 19.5Z',
        fill: 'currentColor'
      }),
      h('circle', {
        cx: '39',
        cy: '13',
        r: '4',
        fill: 'currentColor',
        opacity: '0.6'
      }),
      h('circle', {
        cx: '13',
        cy: '39',
        r: '3',
        fill: 'currentColor',
        opacity: '0.4'
      })
    ])
  }
})

const AnalyticsIcon = defineComponent({
  name: 'AnalyticsIcon',
  setup() {
    return () => h('svg', {
      width: '52',
      height: '52',
      viewBox: '0 0 52 52',
      fill: 'none',
      xmlns: 'http://www.w3.org/2000/svg',
      focusable: 'false'
    }, [
      h('path', {
        d: 'M8.66667 43.3333H43.3333V39H8.66667V43.3333ZM12.1667 34.6667H17.3333V21.6667H12.1667V34.6667ZM21.6667 34.6667H26.8333V13H21.6667V34.6667ZM31.1667 34.6667H36.3333V26H31.1667V34.6667ZM40.6667 34.6667H45.8333V17.3333H40.6667V34.6667Z',
        fill: 'currentColor'
      }),
      h('path', {
        d: 'M6.5 8.66667L15.1667 17.3333L21.6667 10.8333L32.5 21.6667L45.5 8.66667L42.25 5.41667L32.5 15.1667L21.6667 4.33334L12.1667 13.8333L3.25 4.91667L6.5 8.66667Z',
        fill: 'currentColor',
        opacity: '0.7'
      })
    ])
  }
})

const CustomerIcon = defineComponent({
  name: 'CustomerIcon',
  setup() {
    return () => h('svg', {
      width: '52',
      height: '52',
      viewBox: '0 0 52 52',
      fill: 'none',
      xmlns: 'http://www.w3.org/2000/svg',
      focusable: 'false'
    }, [
      h('path', {
        d: 'M26 26C31.7917 26 36.4167 21.375 36.4167 15.5833C36.4167 9.79167 31.7917 5.16667 26 5.16667C20.2083 5.16667 15.5833 9.79167 15.5833 15.5833C15.5833 21.375 20.2083 26 26 26ZM26 30.3333C18.9583 30.3333 4.875 33.8542 4.875 40.8958V46.8333H47.125V40.8958C47.125 33.8542 33.0417 30.3333 26 30.3333Z',
        fill: 'currentColor'
      }),
      h('path', {
        d: 'M39 19.5C41.1583 19.5 42.9 17.7583 42.9 15.6C42.9 13.4417 41.1583 11.7 39 11.7C36.8417 11.7 35.1 13.4417 35.1 15.6C35.1 17.7583 36.8417 19.5 39 19.5Z',
        fill: 'currentColor',
        opacity: '0.6'
      }),
      h('path', {
        d: 'M13 19.5C15.1583 19.5 16.9 17.7583 16.9 15.6C16.9 13.4417 15.1583 11.7 13 11.7C10.8417 11.7 9.1 13.4417 9.1 15.6C9.1 17.7583 10.8417 19.5 13 19.5Z',
        fill: 'currentColor',
        opacity: '0.6'
      })
    ])
  }
})

const OperationsIcon = defineComponent({
  name: 'OperationsIcon',
  setup() {
    return () => h('svg', {
      width: '52',
      height: '52',
      viewBox: '0 0 52 52',
      fill: 'none',
      xmlns: 'http://www.w3.org/2000/svg',
      focusable: 'false'
    }, [
      h('path', {
        d: 'M21.6667 4.33334H30.3333V13H21.6667V4.33334ZM23.8333 39H28.1667V43.3333H23.8333V39ZM13 21.6667H21.6667V30.3333H13V21.6667ZM30.3333 21.6667H39V30.3333H30.3333V21.6667ZM4.33334 13H13V21.6667H4.33334V13ZM39 13H47.6667V21.6667H39V13ZM4.33334 30.3333H13V39H4.33334V30.3333ZM39 30.3333H47.6667V39H39V30.3333Z',
        fill: 'currentColor'
      }),
      h('circle', {
        cx: '26',
        cy: '26',
        r: '6',
        fill: 'currentColor',
        opacity: '0.3'
      }),
      h('path', {
        d: 'M26 19.5L28.8333 22.3333L26 25.1667L23.1667 22.3333L26 19.5Z',
        fill: 'currentColor',
        opacity: '0.8'
      })
    ])
  }
})

const TrendsIcon = defineComponent({
  name: 'TrendsIcon',
  setup() {
    return () => h('svg', {
      width: '52',
      height: '52',
      viewBox: '0 0 52 52',
      fill: 'none',
      xmlns: 'http://www.w3.org/2000/svg',
      focusable: 'false'
    }, [
      h('path', {
        d: 'M43.3333 8.66667V17.3333H34.6667L26 26L19.5 19.5L4.33334 34.6667L7.58334 37.9167L19.5 26L26 32.5L37.9167 20.5833H43.3333V8.66667Z',
        fill: 'currentColor'
      }),
      h('path', {
        d: 'M8.66667 43.3333H47.6667V39H8.66667V43.3333Z',
        fill: 'currentColor',
        opacity: '0.5'
      }),
      h('circle', {
        cx: '41.1667',
        cy: '10.8333',
        r: '2.16667',
        fill: 'currentColor',
        opacity: '0.8'
      }),
      h('circle', {
        cx: '26',
        cy: '32.5',
        r: '1.5',
        fill: 'currentColor',
        opacity: '0.6'
      })
    ])
  }
})

const ScaleIcon = defineComponent({
  name: 'ScaleIcon',
  setup() {
    return () => h('svg', {
      width: '52',
      height: '52',
      viewBox: '0 0 52 52',
      fill: 'none',
      xmlns: 'http://www.w3.org/2000/svg',
      focusable: 'false'
    }, [
      h('path', {
        d: 'M26 4.33334L19.5 10.8333H32.5L26 4.33334Z',
        fill: 'currentColor'
      }),
      h('path', {
        d: 'M23.8333 13V39H28.1667V13H23.8333Z',
        fill: 'currentColor'
      }),
      h('path', {
        d: 'M13 26L6.5 32.5H19.5L13 26Z',
        fill: 'currentColor',
        opacity: '0.7'
      }),
      h('path', {
        d: 'M39 26L32.5 32.5H45.5L39 26Z',
        fill: 'currentColor',
        opacity: '0.7'
      }),
      h('path', {
        d: 'M8.66667 43.3333H43.3333V39H8.66667V43.3333Z',
        fill: 'currentColor',
        opacity: '0.5'
      }),
      h('circle', {
        cx: '13',
        cy: '19.5',
        r: '2.16667',
        fill: 'currentColor',
        opacity: '0.6'
      }),
      h('circle', {
        cx: '39',
        cy: '19.5',
        r: '2.16667',
        fill: 'currentColor',
        opacity: '0.6'
      })
    ])
  }
})

// Service data with 6 AI solution categories mapped to briefing flow - matching the exact design from screenshot
const services = ref<ServiceItem[]>([
  {
    id: 'ai-automations',
    title: 'AUTOMATIZACIÓN CON IA',
    highlightedWord: 'IA',
    highlightColor: '#f59e0b',
    description: 'Automatizamos procesos de comunicación, soporte y gestión interna para mejorar eficiencia operativa.',
    icon: 'automation-icon',
    iconColor: '#f59e0b',
    gridArea: 'auto-span-1'
  },
  {
    id: 'ai-data-analysis',
    title: 'ANÁLISIS AVANZADO DE DATOS',
    highlightedWord: 'DATOS',
    highlightColor: '#8b5cf6',
    description: 'Identificamos patrones, oportunidades y puntos críticos a partir de información interna y operativa.',
    icon: 'analytics-icon',
    iconColor: '#8b5cf6',
    gridArea: 'auto-span-2'
  },
  {
    id: 'ai-conversational-agents',
    title: 'AGENTES CONVERSACIONALES INTELIGENTES',
    highlightedWord: 'INTELIGENTES',
    highlightColor: '#10b981',
    description: 'Creamos agentes para atención, soporte, ventas y automatización de tareas dentro de la empresa.',
    icon: 'customer-icon',
    iconColor: '#10b981',
    gridArea: 'auto-span-1'
  },
  {
    id: 'data-privacy',
    title: 'SEGURIDAD Y PRIVACIDAD DE DATOS',
    highlightedWord: 'PRIVACIDAD',
    highlightColor: '#ef4444',
    description: 'Diseñamos soluciones que evitan exponer datos sensibles a modelos públicos, usando estructuras seguras.',
    icon: 'trends-icon',
    iconColor: '#ef4444',
    gridArea: 'auto-span-1'
  },
  {
    id: 'smart-contracts',
    title: 'SMART CONTRACTS & AUTOMATION',
    highlightedWord: 'AUTOMATION',
    highlightColor: '#3b82f6',
    description: 'Implementamos contratos inteligentes para automatizar acuerdos, pagos y procesos sin intermediarios.',
    icon: 'operations-icon',
    iconColor: '#3b82f6',
    gridArea: 'auto-span-2'
  },
  {
    id: 'blockchain-solutions',
    title: 'TOKENIZACIÓN Y BLOCKCHAIN',
    highlightedWord: 'BLOCKCHAIN',
    highlightColor: '#6366f1',
    description: 'Desarrollamos plataformas para activos digitales, tokenización, DeFi y soluciones descentralizadas.',
    icon: 'scale-icon',
    iconColor: '#6366f1',
    gridArea: 'auto-span-1'
  }
])

// Methods
const getServiceIcon = (iconName: string) => {
  const iconMap: Record<string, any> = {
    'automation-icon': AutomationIcon,
    'analytics-icon': AnalyticsIcon,
    'customer-icon': CustomerIcon,
    'operations-icon': OperationsIcon,
    'trends-icon': TrendsIcon,
    'scale-icon': ScaleIcon
  }
  
  return iconMap[iconName] || AutomationIcon
}

const getIconAriaLabel = (service: ServiceItem): string => {
  const iconLabels: Record<string, string> = {
    'automation-icon': 'Automation and process optimization icon with checkmark and gears',
    'analytics-icon': 'Data analytics icon with bar chart and trend line',
    'customer-icon': 'Customer experience icon with user profiles and community',
    'operations-icon': 'Operations management icon with connected workflow blocks',
    'trends-icon': 'Trend prediction icon with upward arrow and data points',
    'scale-icon': 'Intelligent scaling icon with growth arrows and expansion symbols'
  }
  
  return iconLabels[service.icon] || `${service.title} service icon`
}

const getHighlightedTitle = (service: ServiceItem): string => {
  const { title, highlightedWord, highlightColor } = service
  
  // Create a more sophisticated highlighting with subtle background
  const highlightedSpan = `<span class="highlighted-word" style="
    color: ${highlightColor}; 
    font-weight: var(--font-weight-bold);
    position: relative;
    background: linear-gradient(120deg, transparent 0%, ${highlightColor}15 50%, transparent 100%);
    padding: 0.1em 0.3em;
    border-radius: 0.25em;
    transition: all var(--transition-normal);
  ">${highlightedWord}</span>`
  
  return title.replace(new RegExp(highlightedWord, 'gi'), highlightedSpan)
}

const handleServiceClick = (service: ServiceItem): void => {
  selectedService.value = service.title
  isModalOpen.value = true
}

const handleLeadSubmit = (data: any) => {
  isModalOpen.value = false
  const message = `I am interested in learning more about Skylos and the ${selectedService.value} solution.
  
Name: ${data.name}
Email: ${data.email}
Business Niche: ${data.businessNiche}`
  
  const url = `${CALENDLY_URL}?a1=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}

// Animation configuration
const animationConfig: GridAnimationConfig = {
  staggerDelay: 0.1,
  entranceAnimation: {
    from: { opacity: 0, y: 40, scale: 0.95 },
    to: { opacity: 1, y: 0, scale: 1 },
    duration: 0.6,
    ease: 'power2.out'
  }
}

// Responsive breakpoints
const breakpoints: ResponsiveBreakpoints = {
  mobile: 768,
  tablet: 1200,
  desktop: 1200
}

onMounted(() => {
  // Animation setup will be implemented in later tasks
  console.log('PersonalizedServicesGrid mounted')
})
</script>

<style scoped>
.personalized-services-grid {
  background-color: var(--color-background);
  padding: var(--spacing-4xl) 0;
  position: relative;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-3xl);
}

.section-headline {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  line-height: var(--line-height-tight);
  margin: 0;
  letter-spacing: -0.03em;
  text-align: center;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-lg);
  max-width: 1200px;
  margin: 0 auto;
  contain: layout style;
}

.service-card {
  background-color: var(--services-card-bg);
  border-radius: var(--services-card-radius);
  padding: var(--services-card-padding);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 300ms ease-out;
  position: relative;
  outline: none;
  border: 1px solid rgba(0, 0, 0, 0.04);
  overflow: hidden;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, 
    var(--color-processes) 0%, 
    var(--color-data) 16.66%, 
    var(--color-customer) 33.33%, 
    var(--color-operations) 50%, 
    var(--color-trends) 66.66%, 
    var(--color-scale) 100%
  );
  opacity: 0;
  transition: opacity var(--services-transition);
}

.service-card:hover {
  transform: translateY(var(--services-card-lift));
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.service-card:hover::before {
  opacity: 1;
}

.service-card:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 4px;
  transform: translateY(var(--services-card-lift));
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12), 0 0 0 4px rgba(44, 62, 80, 0.1);
}

.service-card:focus-visible::before {
  opacity: 1;
}

.service-card:active {
  transform: translateY(-4px) scale(0.98);
  transition: all 150ms ease-out;
}

.service-icon {
  margin-bottom: var(--spacing-xl);
  position: relative;
}

.icon-container {
  width: 56px;
  height: 56px;
  border-radius: var(--border-radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.95) 0%, 
    rgba(255, 255, 255, 0.8) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all var(--services-transition);
  overflow: hidden;
  will-change: transform;
}

.icon-container::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--border-radius-xl);
  background: currentColor;
  opacity: 0.08;
  transition: opacity var(--services-transition);
}

.service-svg-icon {
  width: 52px;
  height: 52px;
  position: relative;
  z-index: 2;
  transition: all var(--services-transition);
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));
  will-change: transform;
}

.service-card:hover .icon-container {
  transform: scale(1.08) rotate(2deg);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  border-color: rgba(255, 255, 255, 1);
}

.service-card:hover .icon-container::before {
  opacity: 0.12;
}

.service-card:hover .service-svg-icon {
  transform: scale(1.05);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15));
}

.service-card:focus-visible .icon-container {
  transform: scale(1.08) rotate(2deg);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
}

.service-card:focus-visible .service-svg-icon {
  transform: scale(1.05);
}

.service-content {
  text-align: left;
  position: relative;
  z-index: 2;
}

.service-card::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle at center, 
    rgba(255, 255, 255, 0.4) 0%, 
    rgba(255, 255, 255, 0.1) 40%, 
    transparent 70%
  );
  border-radius: 50%;
  transform: translate(40px, -40px);
  pointer-events: none;
  z-index: 1;
}

.service-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary);
  line-height: var(--line-height-snug);
  margin: 0 0 var(--spacing-lg) 0;
  letter-spacing: -0.02em;
}

.service-description {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  color: var(--color-text-light);
  line-height: var(--line-height-relaxed);
  margin: 0;
  letter-spacing: 0.01em;
}

.service-title :deep(.highlighted-word) {
  display: inline-block;
  transform-origin: center;
  transition: all var(--transition-normal);
}

.service-card:hover .service-title :deep(.highlighted-word) {
  transform: scale(1.02);
  filter: brightness(1.1);
}

/* Responsive Design - Mobile First */
@media (max-width: 767px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
  
  .section-headline {
    font-size: var(--font-size-3xl);
    letter-spacing: -0.02em;
  }
  
  .service-card {
    padding: var(--spacing-xl);
  }
}

/* Tablet Layout - 2-column asymmetric for 6 cards */
@media (min-width: 768px) and (max-width: 1199px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-lg);
  }
  
  /* Create asymmetric layout for visual interest */
  .service-card:nth-child(1) { grid-column: 1; }
  .service-card:nth-child(2) { grid-column: 2; }
  .service-card:nth-child(3) { grid-column: 1; }
  .service-card:nth-child(4) { grid-column: 2; }
  .service-card:nth-child(5) { grid-column: 1; }
  .service-card:nth-child(6) { grid-column: 2; }
  
  /* Enhance certain cards for visual hierarchy */
  .service-card:nth-child(2),
  .service-card:nth-child(5) {
    padding: var(--spacing-3xl);
  }
  
  .service-card:nth-child(2) .service-title,
  .service-card:nth-child(5) .service-title {
    font-size: var(--font-size-2xl);
    line-height: var(--line-height-tight);
    margin-bottom: var(--spacing-xl);
  }
  
  .service-card:nth-child(2) .service-description,
  .service-card:nth-child(5) .service-description {
    font-size: var(--font-size-lg);
    line-height: var(--line-height-relaxed);
  }
}

/* Accessibility - Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .service-card,
  .icon-container,
  .service-svg-icon,
  .service-title :deep(.highlighted-word) {
    transition: none;
  }
  
  .service-card:hover,
  .service-card:focus-visible {
    transform: none;
  }
  
  .service-card:hover .icon-container,
  .service-card:focus-visible .icon-container {
    transform: none;
  }
  
  .service-card:hover .service-svg-icon,
  .service-card:focus-visible .service-svg-icon {
    transform: none;
  }
}

/* Desktop Layout - Clean 3-column Grid for 6 cards */
@media (min-width: 1200px) {
  .services-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-xl);
    grid-auto-rows: minmax(280px, auto);
  }
  
  .service-card {
    padding: var(--spacing-3xl);
  }
  
  .service-card .service-title {
    font-size: var(--font-size-2xl);
    line-height: var(--line-height-tight);
    margin-bottom: var(--spacing-xl);
  }
  
  .service-card .service-description {
    font-size: var(--font-size-lg);
    line-height: var(--line-height-relaxed);
  }
  
  /* Create visual hierarchy with asymmetric sizing */
  .service-card:nth-child(2) {
    grid-row: span 1;
    padding: var(--spacing-4xl);
  }
  
  .service-card:nth-child(5) {
    grid-row: span 1;
    padding: var(--spacing-4xl);
  }
}
</style>