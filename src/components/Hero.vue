<template>
  <section class="hero">
    <!-- Geometric Decorations -->
    <div class="geometric-decoration hero-decoration-1" ref="heroDecoration1">
      <img src="/Images/correct images/technology (1).png" alt="Geometric decoration">
    </div>
    <div class="geometric-decoration hero-decoration-2" ref="heroDecoration2">
      <img src="/Images/correct images/technology (2).png" alt="Geometric decoration">
    </div>
    
    <div class="container">
      <div class="hero-content">
        <h1 class="hero-headline">
          {{ heroTitle }}
        </h1>
        <p class="hero-description">
          {{ heroDescription }}
        </p>

      </div>
      
      <!-- AI Services Cards -->
      <div class="hero-services-cards">
        <div class="services-grid">
          <article 
            v-for="service in services" 
            :key="service.id"
            class="service-card"
            :class="`service-card--${service.id}`"
            :style="{ '--service-color': service.iconColor }"
            tabindex="0"
            role="button"
            :aria-label="`Learn more about ${service.title}`"
            @click="handleServiceClick(service)"
            @keydown.enter="handleServiceClick(service)"
            @keydown.space.prevent="handleServiceClick(service)"
          >
            <div class="service-content">
              <h3 class="service-title">
                <span v-html="getHighlightedTitle(service)"></span>
              </h3>
            </div>
            
            <div class="service-icon">
              <!-- Actual images for idle and hover states -->
              <div class="image-container">
                <div class="service-image idle-image">
                  <img :src="service.idleImage" :alt="`${service.title} - idle state`" />
                </div>
                <div class="service-image hover-image">
                  <img :src="service.hoverImage" :alt="`${service.title} - hover state`" />
                </div>
              </div>
            </div>
            
            <!-- Action button -->
            <div class="service-action">
              <button class="action-button" :style="{ backgroundColor: service.iconColor }">
                ⟫
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- AI Service Popup -->
    <AIServicePopup
      :isOpen="isPopupOpen"
      :serviceId="currentServiceId"
      @close="closeServicePopup"
      @ctaClick="handlePopupCtaClick"
    />
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, defineComponent, h, computed } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '@/composables/useLanguage'
import { SERVICE_POPUP_MAPPING, type ServiceId, type PopupServiceId } from '@/types/popup'
import AIServicePopup from '@/components/popups/AIServicePopup.vue'

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

// Language composable
const { t, currentLanguage } = useLanguage()
const router = useRouter()

// Reactive translations
const heroTitle = computed(() =>
  currentLanguage.value === 'es'
    ? 'Automatizamos procesos empresariales con IA y Blockchain de forma segura'
    : 'We automate business processes with AI and Blockchain securely'
)

const heroDescription = computed(() =>
  currentLanguage.value === 'es'
    ? 'Transformamos tecnología compleja en resultados de negocio tangibles, diseñando soluciones personalizadas enfocadas en eficiencia, seguridad y crecimiento.'
    : 'We turn complex technology into tangible business results by building custom solutions focused on efficiency, security, and growth.'
)

// Template refs
const heroDecoration1 = ref<HTMLElement>()
const heroDecoration2 = ref<HTMLElement>()

// Popup state management
const isPopupOpen = ref<boolean>(false)
const currentServiceId = ref<PopupServiceId | null>(null)
const debounceTimeout = ref<number | null>(null)

// TypeScript interfaces
interface ServiceItem {
  id: string
  title: string
  highlightedWord: string
  highlightColor: string
  description: string
  icon: string
  iconColor: string
  idleImage: string
  hoverImage: string
}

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

// Service data with 6 AI solution categories - mapped to briefing flow service types
const services = computed<ServiceItem[]>(() => [
  {
    id: 'ai-automations',
    title: currentLanguage.value === 'es'
      ? 'Automatización con IA'
      : 'AI Automation',
    highlightedWord: currentLanguage.value === 'es' ? 'IA' : 'AI',
    highlightColor: '#f59e0b',
    description: 'Automatización de procesos empresariales con IA',
    icon: 'automation-icon',
    iconColor: '#f59e0b',
    idleImage: '/Images/correct images/technology (3).png',
    hoverImage: '/Images/correct images/technology (4).png'
  },
  {
    id: 'ai-conversational-agents',
    title: currentLanguage.value === 'es'
      ? 'Agentes conversacionales inteligentes'
      : 'Intelligent Conversational Agents',
    highlightedWord: currentLanguage.value === 'es' ? 'inteligentes' : 'Intelligent',
    highlightColor: '#10b981',
    description: 'Agentes para atención, soporte y gestión interna',
    icon: 'customer-icon',
    iconColor: '#10b981',
    idleImage: '/Images/correct images/technology (1).png',
    hoverImage: '/Images/correct images/technology (2).png'
  },
  {
    id: 'ai-data-analysis',
    title: currentLanguage.value === 'es'
      ? 'Análisis avanzado de datos'
      : 'Advanced Data Analysis',
    highlightedWord: currentLanguage.value === 'es' ? 'datos' : 'Data',
    highlightColor: '#8b5cf6',
    description: 'Identificación de patrones y oportunidades de negocio',
    icon: 'analytics-icon',
    iconColor: '#8b5cf6',
    idleImage: '/Images/correct images/technology (5).png',
    hoverImage: '/Images/correct images/technology (7).png'
  },
  {
    id: 'ai-agents',
    title: currentLanguage.value === 'es'
      ? 'Seguridad y privacidad de datos'
      : 'Data Security & Privacy',
    highlightedWord: currentLanguage.value === 'es' ? 'privacidad' : 'Privacy',
    highlightColor: '#e74c3c',
    description: 'Soluciones con enfoque en datos privados y entornos seguros',
    icon: 'analytics-icon',
    iconColor: '#e74c3c',
    idleImage: '/Images/correct images/technology (15).png',
    hoverImage: '/Images/correct images/technology (16).png'
  },
  {
    id: 'ai-operations-optimizations',
    title: currentLanguage.value === 'es'
      ? 'Smart Contracts & Automation'
      : 'Smart Contracts & Automation',
    highlightedWord: 'Automation',
    highlightColor: '#3498db',
    description: 'Automatización de acuerdos y procesos mediante contratos inteligentes',
    icon: 'automation-icon',
    iconColor: '#3498db',
    idleImage: '/Images/correct images/technology (17).png',
    hoverImage: '/Images/correct images/technology (19).png'
  },
  {
    id: 'web3-solutions',
    title: currentLanguage.value === 'es'
      ? 'Tokenización y soluciones Blockchain'
      : 'Tokenization & Blockchain Solutions',
    highlightedWord: currentLanguage.value === 'es' ? 'Blockchain' : 'Blockchain',
    highlightColor: '#9b59b6',
    description: 'Activos digitales, tokenización, DeFi y soluciones descentralizadas',
    icon: 'customer-icon',
    iconColor: '#9b59b6',
    idleImage: '/Images/correct images/technology (22).png',
    hoverImage: '/Images/correct images/technology (18).png'
  }
])

// Methods

const getHighlightedTitle = (service: ServiceItem): string => {
  const { title, highlightedWord, highlightColor } = service
  
  // First, handle the highlighting, then add line breaks
  // For multi-word cases that span across line breaks, we need special handling
  let processedTitle = title
  
  if (highlightedWord === 'customer experience') {
    // Special case: highlight spans across the line break (English)
    processedTitle = title.replace(/customer experience/gi, `<span class="highlighted-word" style="
      color: ${highlightColor}; 
      font-weight: 700;
      position: relative;
      background: linear-gradient(120deg, transparent 0%, ${highlightColor}15 50%, transparent 100%);
      padding: 0.1em 0.3em;
      border-radius: 0.25em;
      transition: all 0.3s ease;
    ">customer experience</span>`)
  } else if (highlightedWord === 'experiencia del cliente') {
    // Special case: highlight spans across the line break (Spanish)
    processedTitle = title.replace(/experiencia del cliente/gi, `<span class="highlighted-word" style="
      color: ${highlightColor}; 
      font-weight: 700;
      position: relative;
      background: linear-gradient(120deg, transparent 0%, ${highlightColor}15 50%, transparent 100%);
      padding: 0.1em 0.3em;
      border-radius: 0.25em;
      transition: all 0.3s ease;
    ">experiencia del cliente</span>`)
  } else {
    // Normal case: highlight single words
    const highlightedSpan = `<span class="highlighted-word" style="
      color: ${highlightColor}; 
      font-weight: 700;
      position: relative;
      background: linear-gradient(120deg, transparent 0%, ${highlightColor}15 50%, transparent 100%);
      padding: 0.1em 0.3em;
      border-radius: 0.25em;
      transition: all 0.3s ease;
    ">${highlightedWord}</span>`
    
    processedTitle = title.replace(new RegExp(highlightedWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), highlightedSpan)
  }
  
  return processedTitle
}

// Popup management methods with comprehensive error handling
const openServicePopup = (serviceId: ServiceId): void => {
  try {
    // Validate service ID parameter
    if (!serviceId) {
      if (import.meta.env.DEV) {
        console.warn('Hero: openServicePopup called with null/undefined serviceId')
      }
      return
    }

    if (typeof serviceId !== 'string') {
      if (import.meta.env.DEV) {
        console.warn('Hero: openServicePopup called with invalid serviceId type:', typeof serviceId)
      }
      return
    }

    // Validate that service ID exists in mapping
    if (!(serviceId in SERVICE_POPUP_MAPPING)) {
      if (import.meta.env.DEV) {
        console.warn('Hero: Invalid service ID provided to openServicePopup:', serviceId)
        console.warn('Hero: Valid service IDs are:', Object.keys(SERVICE_POPUP_MAPPING))
      }
      return
    }

    // Handle multiple rapid requests - prevent opening if already in process
    if (debounceTimeout.value) {
      if (import.meta.env.DEV) {
        console.warn('Hero: Popup opening already in progress, ignoring rapid click')
      }
      return
    }

    // Prevent opening if popup is already open with same service
    if (isPopupOpen.value && currentServiceId.value === SERVICE_POPUP_MAPPING[serviceId]) {
      if (import.meta.env.DEV) {
        console.warn('Hero: Popup already open for service:', serviceId)
      }
      return
    }
    
    // Debounce rapid clicks to prevent state conflicts
    debounceTimeout.value = window.setTimeout(() => {
      try {
        const popupServiceId = SERVICE_POPUP_MAPPING[serviceId]
        
        // Double-check mapping result
        if (!popupServiceId) {
          if (import.meta.env.DEV) {
            console.error('Hero: Service mapping returned null for serviceId:', serviceId)
          }
          return
        }

        // Graceful state transition
        if (isPopupOpen.value) {
          // Close existing popup first, then open new one
          isPopupOpen.value = false
          currentServiceId.value = null
          
          // Small delay to allow cleanup
          setTimeout(() => {
            currentServiceId.value = popupServiceId
            isPopupOpen.value = true
          }, 100)
        } else {
          currentServiceId.value = popupServiceId
          isPopupOpen.value = true
        }
        
        debounceTimeout.value = null
        
        if (import.meta.env.DEV) {
          console.log('Hero: Successfully opened popup for service:', serviceId, '-> popup:', popupServiceId)
        }
      } catch (error) {
        console.error('Hero: Error in popup opening timeout:', error)
        // Reset state on error
        isPopupOpen.value = false
        currentServiceId.value = null
        debounceTimeout.value = null
      }
    }, 50)
  } catch (error) {
    console.error('Hero: Error in openServicePopup:', error)
    // Reset state on error
    if (debounceTimeout.value) {
      clearTimeout(debounceTimeout.value)
      debounceTimeout.value = null
    }
    isPopupOpen.value = false
    currentServiceId.value = null
  }
}

const closeServicePopup = (): void => {
  try {
    // Clear any pending debounce timeout
    if (debounceTimeout.value) {
      clearTimeout(debounceTimeout.value)
      debounceTimeout.value = null
      
      if (import.meta.env.DEV) {
        console.log('Hero: Cleared pending popup opening timeout during close')
      }
    }
    
    // Graceful state cleanup
    const wasOpen = isPopupOpen.value
    isPopupOpen.value = false
    currentServiceId.value = null
    
    if (import.meta.env.DEV && wasOpen) {
      console.log('Hero: Successfully closed popup')
    }
  } catch (error) {
    console.error('Hero: Error in closeServicePopup:', error)
    // Force reset state on error
    isPopupOpen.value = false
    currentServiceId.value = null
    if (debounceTimeout.value) {
      clearTimeout(debounceTimeout.value)
      debounceTimeout.value = null
    }
  }
}

const handleServiceClick = (service: ServiceItem): void => {
  try {
    // Validate service parameter
    if (!service) {
      if (import.meta.env.DEV) {
        console.warn('Hero: handleServiceClick called with null/undefined service')
      }
      return
    }

    if (!service.id) {
      if (import.meta.env.DEV) {
        console.warn('Hero: handleServiceClick called with service missing id:', service)
      }
      return
    }

    // Open popup instead of navigating to briefing flow
    openServicePopup(service.id as ServiceId)
  } catch (error) {
    console.error('Hero: Error in handleServiceClick:', error)
    if (import.meta.env.DEV) {
      console.warn('Hero: Failed to handle service click for service:', service)
    }
  }
}

const handlePopupCtaClick = (serviceId: PopupServiceId): void => {
  try {
    // Validate serviceId parameter
    if (!serviceId) {
      if (import.meta.env.DEV) {
        console.warn('Hero: handlePopupCtaClick called with null/undefined serviceId')
      }
      // Still close popup even if serviceId is invalid
      closeServicePopup()
      return
    }

    if (import.meta.env.DEV) {
      console.log('Hero: CTA clicked for service:', serviceId)
    }

    // Close the popup first
    closeServicePopup()
    
    // Navigate to consultation scheduling page
    // This maintains the CTA functionality while using the popup system
    router.push('/consultation').catch((error) => {
      console.error('Hero: Navigation error after CTA click:', error)
      if (import.meta.env.DEV) {
        console.warn('Hero: Failed to navigate to consultation page')
      }
    })
  } catch (error) {
    console.error('Hero: Error in handlePopupCtaClick:', error)
    // Ensure popup is closed even on error
    try {
      closeServicePopup()
    } catch (closeError) {
      console.error('Hero: Error closing popup after CTA error:', closeError)
    }
  }
}

onMounted(() => {
  // Modern floating entrance animations
  const decorations = [heroDecoration1, heroDecoration2]
  
  decorations.forEach((decoration, index) => {
    if (decoration.value) {
      gsap.fromTo(decoration.value, {
        opacity: 0,
        y: 20 + (index * 10)
      }, {
        opacity: 0.9,
        y: 0,
        duration: 1.2 + (index * 0.2),
        delay: index * 0.15,
        ease: "power2.out"
      })
    }
  })

  // Enhanced floating animation with more pronounced movement
  gsap.to('.hero .geometric-decoration:nth-child(1)', {
    y: '+=25',
    x: '+=15',
    rotation: '+=8',
    duration: 7,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  })

  gsap.to('.hero .geometric-decoration:nth-child(2)', {
    y: '+=30',
    x: '-=12',
    rotation: '-=6',
    duration: 8,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.5
  })

  // Additional circular floating motion
  gsap.to('.hero .geometric-decoration:nth-child(1)', {
    motionPath: {
      path: "M0,0 Q20,15 0,30 Q-20,15 0,0",
      autoRotate: false,
    },
    duration: 12,
    ease: "none",
    repeat: -1,
    yoyo: true
  })

  gsap.to('.hero .geometric-decoration:nth-child(2)', {
    motionPath: {
      path: "M0,0 Q-18,20 0,35 Q18,20 0,0",
      autoRotate: false,
    },
    duration: 14,
    ease: "none",
    repeat: -1,
    yoyo: true,
    delay: 2
  })

  // Slower continuous rotation
  gsap.to('.hero .geometric-decoration', {
    rotation: '+=360',
    duration: 100,
    ease: "none",
    repeat: -1,
    stagger: 25
  })

  // Scale pulsing animation
  gsap.to('.hero .geometric-decoration', {
    scale: '+=0.05',
    duration: 5,
    ease: "power1.inOut",
    yoyo: true,
    repeat: -1,
    stagger: 0.6
  })
})

// Cleanup on unmount
onUnmounted(() => {
  try {
    // Clear any pending debounce timeout
    if (debounceTimeout.value) {
      clearTimeout(debounceTimeout.value)
      debounceTimeout.value = null
      
      if (import.meta.env.DEV) {
        console.log('Hero: Cleared debounce timeout on component unmount')
      }
    }
    
    // Reset popup state
    isPopupOpen.value = false
    currentServiceId.value = null
  } catch (error) {
    console.error('Hero: Error during component cleanup:', error)
  }
})
</script>

<style scoped>
.hero {
  background-color: var(--color-background);
  padding: var(--spacing-4xl) 0;
  min-height: 80vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.hero-content {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.hero-headline {
  font-family: var(--font-family-primary);
  font-size: 4.5rem;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1.2;
  margin-bottom: var(--spacing-xl);
}

.hero-description {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
  line-height: 1.6;
  margin-bottom: var(--spacing-2xl);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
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
  filter: brightness(1.2) contrast(1.2) saturate(1.2);
}

.hero-content {
  position: relative;
  z-index: 20;
}

.hero-decoration-1 {
  top: 5%;
  right: 5%;
  width: 300px;
  height: 300px;
  z-index: 5;
  transform: rotate(15deg);
}

.hero-decoration-2 {
  bottom: 5%;
  left: 5%;
  width: 280px;
  height: 280px;
  z-index: 5;
  transform: rotate(-10deg);
}





/* Hero Services Cards */
.hero-services-cards {
  margin-top: var(--spacing-4xl);
  position: relative;
  z-index: 20;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: var(--spacing-md);
  max-width: 1000px;
  margin: 0 auto;
}

.service-card {
  background-color: rgba(255, 255, 255, 0.85); /* Slightly more transparent */
  border-radius: var(--border-radius-2xl); /* Big Sur Style Roundness */
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-md); /* Soft float shadow */
  cursor: pointer;
  transition: all 400ms cubic-bezier(0.16, 1, 0.3, 1); /* Apple-style ease */
  position: relative;
  outline: none;
  border: 1px solid rgba(255, 255, 255, 0.6); /* Glass border */
  overflow: hidden;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 80px;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--service-color);
  opacity: 0;
  transition: opacity 300ms ease-out;
}

.service-card:hover {
  transform: translateY(-6px) scale(1.02); /* Slight scale for responsiveness */
  box-shadow: var(--shadow-lg);
  background-color: var(--service-color);
  border-color: var(--service-color);
}

.service-card:hover::before {
  opacity: 0;
}

.service-card:focus-visible {
  outline: 2px solid white;
  outline-offset: 4px;
  transform: translateY(-8px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  background-color: var(--service-color);
  border-color: var(--service-color);
}

.service-card:focus-visible::before {
  opacity: 0;
}

.service-card:focus-visible .service-title {
  color: white;
}

.service-card:focus-visible .service-title :deep(.highlighted-word) {
  transform: scale(1.02);
  filter: brightness(1.1);
  color: rgba(255, 255, 255, 0.9) !important;
  background: rgba(255, 255, 255, 0.2) !important;
  font-weight: 800 !important;
}

.service-card:focus-visible .action-button {
  background-color: white !important;
  color: var(--service-color);
  transform: scale(1.05);
}

.service-card:active {
  transform: translateY(-4px) scale(0.98);
  transition: all 150ms ease-out;
}

.service-icon {
  position: relative;
  width: 80px;
  height: 80px;
  overflow: hidden;
  border-radius: 12px;
  flex-shrink: 0;
  transition: all 300ms ease-out;
}

/* Image placeholder container */
.image-container {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  transition: all 300ms ease-out;
}

.service-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  transition: all 300ms ease-out;
  overflow: hidden;
}

.service-image img {
  width: 70%;
  height: 70%;
  object-fit: contain;
  border-radius: 8px;
  transition: all 300ms ease-out;
  margin: 15%;
}

/* Remove border constraints on hover */
.service-card:hover .service-icon {
  overflow: visible;
  border-radius: 0;
}

.service-card:hover .image-container {
  overflow: visible;
  border-radius: 0;
}

.service-card:hover .service-image {
  overflow: visible;
  border-radius: 0;
}

.service-card:hover .service-image img {
  border-radius: 0;
}

.idle-image {
  opacity: 1;
  transform: scale(1);
  z-index: 2;
}

.hover-image {
  opacity: 0;
  transform: scale(0.95);
  z-index: 1;
}

.service-card:hover .idle-image {
  opacity: 0;
  transform: scale(1.05);
}

.service-card:hover .hover-image {
  opacity: 1;
  transform: scale(1);
}

.service-card:hover .hover-image img {
  transform: scale(1.1);
  filter: brightness(1.1) saturate(1.2);
}

/* Focus states - match hover behavior */
.service-card:focus-visible .service-icon {
  overflow: visible;
  border-radius: 0;
}

.service-card:focus-visible .image-container {
  overflow: visible;
  border-radius: 0;
}

.service-card:focus-visible .service-image {
  overflow: visible;
  border-radius: 0;
}

.service-card:focus-visible .service-image img {
  border-radius: 0;
}

.service-card:focus-visible .idle-image {
  opacity: 0;
  transform: scale(1.05);
}

.service-card:focus-visible .hover-image {
  opacity: 1;
  transform: scale(1);
}

.service-card:focus-visible .hover-image img {
  transform: scale(1.1);
  filter: brightness(1.1) saturate(1.2);
}

.service-content {
  text-align: left;
  position: relative;
  z-index: 2;
  flex: 1;
  margin-right: var(--spacing-md);
}

.service-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-primary);
  line-height: 1.3;
  margin: 0;
  letter-spacing: -0.02em;
  transition: all 300ms ease-out;
}

/* Desktop enhancement - larger font size */
@media (min-width: 1024px) {
  .service-title {
    font-size: var(--font-size-xl);
    line-height: 1.2;
  }
}

.service-card:hover .service-title {
  color: white;
}

.service-action {
  display: flex;
  align-items: center;
  margin-left: var(--spacing-sm);
}

.action-button {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 300ms ease-out;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.action-button:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.service-card:hover .action-button {
  background-color: white !important;
  color: var(--service-color);
  transform: scale(1.05);
}

.service-title :deep(.highlighted-word) {
  display: inline-block;
  transform-origin: center;
  transition: all 300ms ease-out;
}

.service-card:hover .service-title :deep(.highlighted-word) {
  transform: scale(1.02);
  filter: brightness(1.1);
  color: rgba(255, 255, 255, 0.9) !important;
  background: rgba(255, 255, 255, 0.2) !important;
  font-weight: 800 !important;
}

@media (max-width: 1024px) {
  .hero-headline {
    font-size: 3.5rem;
  }
  
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: var(--spacing-md);
  }
}

@media (max-width: 768px) {
  .hero {
    padding: var(--spacing-2xl) 0;
    min-height: 60vh;
  }

  .hero-headline {
    font-size: 2.5rem;
    margin-bottom: var(--spacing-lg);
  }

  .hero-description {
    font-size: var(--font-size-base);
    margin-bottom: var(--spacing-xl);
  }

  .hero-decoration-1 {
    width: 200px;
    height: 200px;
    top: -10%;
    right: -20%;
  }

  .hero-decoration-2 {
    width: 180px;
    height: 180px;
    bottom: -15%;
    left: -25%;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(6, 1fr);
    gap: var(--spacing-md);
  }
  
  .service-card {
    padding: var(--spacing-lg);
    min-height: 90px;
  }
  
  .service-icon {
    width: 80px;
    height: 80px;
  }
  
  .service-title {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    line-height: var(--line-height-snug);
  }
  
  .action-button {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }
  
  .hero-services-cards {
    margin-top: var(--spacing-2xl);
  }
}

@media (max-width: 640px) {
  .hero-headline {
    font-size: 2rem;
  }
  
  .hero-description {
    font-size: var(--font-size-lg);
  }
  
  .service-card {
    padding: var(--spacing-xl);
    min-height: 100px;
  }
  
  .service-title {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
  }
  
  .service-icon {
    width: 90px;
    height: 90px;
  }
  
  .action-button {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }
  
  .hero-decoration-1 {
    width: 150px;
    height: 150px;
  }

  .hero-decoration-2 {
    width: 140px;
    height: 140px;
  }
}

/* Accessibility - Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .service-card,
  .service-title,
  .service-title :deep(.highlighted-word),
  .service-image,
  .service-image img,
  .idle-image,
  .hover-image,
  .action-button {
    transition: none;
  }
  
  .service-card:hover,
  .service-card:focus-visible {
    transform: none;
    background-color: var(--service-color);
    border-color: var(--service-color);
  }
  
  .service-card:hover .service-title,
  .service-card:focus-visible .service-title {
    color: white;
  }
  
  .service-card:hover .service-title :deep(.highlighted-word),
  .service-card:focus-visible .service-title :deep(.highlighted-word) {
    color: rgba(255, 255, 255, 0.9) !important;
    background: rgba(255, 255, 255, 0.2) !important;
    font-weight: 800 !important;
    transform: none;
    filter: none;
  }
  
  .service-card:hover .action-button,
  .service-card:focus-visible .action-button {
    background-color: white !important;
    color: var(--service-color);
    transform: none;
  }
  
  .service-card:hover .idle-image,
  .service-card:focus-visible .idle-image {
    opacity: 1;
    transform: none;
  }
  
  .service-card:hover .hover-image,
  .service-card:focus-visible .hover-image {
    opacity: 0;
    transform: none;
  }
  
  .service-card:hover .hover-image img,
  .service-card:focus-visible .hover-image img {
    transform: none;
    filter: none;
  }
  
  .service-card:hover .service-icon,
  .service-card:focus-visible .service-icon {
    overflow: hidden;
    border-radius: 12px;
  }
  
  .service-card:hover .image-container,
  .service-card:focus-visible .image-container {
    overflow: hidden;
    border-radius: 12px;
  }
  
  .service-card:hover .service-image,
  .service-card:focus-visible .service-image {
    overflow: hidden;
    border-radius: 12px;
  }
  
  .service-card:hover .service-image img,
  .service-card:focus-visible .service-image img {
    border-radius: 12px;
  }
  
  .action-button:hover {
    transform: none;
  }
}
</style>