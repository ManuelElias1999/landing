<template>
  <PopupOverlay
    :is-open="isOpen"
    :aria-label="`${popupContent?.title || 'AI Solutions'} information popup`"
    @close="handleClose"
  >
    <div class="ai-service-popup" ref="popupElement">
      <!-- Header with close button -->
      <header class="popup-header">
        <h2 id="popup-title" class="popup-title">
          {{ popupContent?.title || 'AI Solutions' }}
        </h2>
        <button
          type="button"
          class="close-button"
          @click="handleClose"
          :aria-label="`Close ${popupContent?.title || 'AI Solutions'} popup`"
          aria-describedby="popup-description"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </header>

      <!-- Main content with lazy loading -->
      <main id="popup-description" class="popup-content" role="main" aria-live="polite">
        <!-- Lazy load content only when popup is open -->
        <template v-if="shouldLoadContent">
          <!-- Why it matters section -->
          <section class="content-section" aria-labelledby="why-it-matters-title">
            <h3 id="why-it-matters-title" class="section-title">Why It Matters</h3>
            <p class="section-text">
              {{ popupContent?.whyItMatters || 'AI solutions can transform your business operations and drive growth.' }}
            </p>
          </section>

          <!-- Statistics section -->
          <section v-if="popupContent?.statistics?.length" class="content-section" aria-labelledby="statistics-title">
            <h3 id="statistics-title" class="section-title">Key Statistics</h3>
            <ul class="statistics-list" role="list" aria-label="Key statistics about AI services">
              <li 
                v-for="(stat, index) in popupContent.statistics" 
                :key="index"
                class="statistic-item"
                role="listitem"
              >
                {{ stat }}
              </li>
            </ul>
          </section>

          <!-- Real case study section -->
          <section v-if="popupContent?.realCase" class="content-section" aria-labelledby="case-study-title">
            <h3 id="case-study-title" class="section-title">{{ popupContent.realCase.company }}</h3>
            <p class="section-text">{{ popupContent.realCase.description }}</p>
            <ul v-if="popupContent.realCase.metrics?.length" class="metrics-list" role="list" aria-label="Case study metrics and results">
              <li 
                v-for="(metric, index) in popupContent.realCase.metrics" 
                :key="index"
                class="metric-item"
                role="listitem"
              >
                {{ metric }}
              </li>
            </ul>
          </section>

          <!-- Learn more links section -->
          <section v-if="popupContent?.learnMoreLinks?.length" class="content-section" aria-labelledby="learn-more-title">
            <h3 id="learn-more-title" class="section-title">Learn More</h3>
            <ul class="links-list" role="list" aria-label="External resources and additional information">
              <li 
                v-for="(link, index) in popupContent.learnMoreLinks" 
                :key="index"
                class="link-item"
                role="listitem"
              >
                <a
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="external-link"
                  @click="handleExternalLinkClick(link.url, link.text)"
                  @keydown="handleLinkKeydown($event, link.url, link.text)"
                  :aria-label="`${link.text} - opens in new tab`"
                >
                  {{ link.text }}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="external-icon" aria-hidden="true">
                    <path d="M18 13V19C18 19.5304 17.7893 20.0391 17.4142 20.4142C17.0391 20.7893 16.5304 21 16 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V8C3 7.46957 3.21071 6.96086 3.58579 6.58579C3.96086 6.21071 4.46957 6 5 6H11M15 3H21V9M10 14L21 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </a>
              </li>
            </ul>
          </section>
        </template>
        
        <!-- Loading placeholder for better UX -->
        <div v-else-if="isOpen" class="content-loading" role="status" aria-live="polite">
          <div class="loading-spinner" aria-label="Loading AI service content"></div>
          <span class="sr-only">Loading content, please wait...</span>
        </div>
      </main>

      <!-- Footer with CTA -->
      <footer class="popup-footer">
        <button
          type="button"
          class="cta-button"
          @click="handleCtaClick"
          @keydown="handleCtaKeydown"
          :aria-label="`${popupContent?.ctaText || 'Get Started with AI Solutions'} - navigate to consultation page`"
          aria-describedby="popup-title"
        >
          {{ popupContent?.ctaText || 'Get Started with AI Solutions' }}
        </button>
      </footer>
    </div>
  </PopupOverlay>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import PopupOverlay from './PopupOverlay.vue'
import { useLanguage } from '@/composables/useLanguage'
import { en, es } from '@/translations'
import { SERVICE_POPUP_MAPPING } from '@/types/popup'
import type { PopupServiceId, AIServicePopupContent, PopupRealCase, PopupLearnMoreLink } from '@/types/popup'

interface AIServicePopupProps {
  isOpen: boolean
  serviceId: string | null
}

interface AIServicePopupEmits {
  (e: 'close'): void
  (e: 'ctaClick', serviceId: string): void
}

const props = defineProps<AIServicePopupProps>()
const emit = defineEmits<AIServicePopupEmits>()

const { currentLanguage } = useLanguage()

// Performance monitoring
const popupElement = ref<HTMLElement>()
const performanceMetrics = ref({
  openTime: 0,
  renderTime: 0,
  contentLoadTime: 0
})

// Lazy loading state
const shouldLoadContent = ref(false)
const contentLoadDelay = 50 // ms delay for smooth animation

// Get the current translations object based on language
const currentTranslations = computed(() => {
  return currentLanguage.value === 'es' ? es : en
})

// Comprehensive fallback content for when translations are missing or invalid service ID
const getFallbackContent = (reason?: string): AIServicePopupContent => {
  if (import.meta.env.DEV && reason) {
    console.warn(`AIServicePopup: Using fallback content due to: ${reason}`)
  }
  
  return {
    title: 'AI Solutions 🤖',
    whyItMatters: 'Artificial Intelligence can transform your business operations, improve efficiency, and drive growth through intelligent automation and data-driven insights.',
    statistics: [
      'AI adoption has grown by 270% over the past 4 years',
      'Companies using AI report 15% increase in productivity',
      'AI can reduce operational costs by up to 30%'
    ],
    realCase: {
      company: 'Enterprise Success Story',
      description: 'A leading company implemented AI solutions to optimize their operations and customer experience.',
      metrics: [
        'Improved efficiency by 40%',
        'Reduced costs by 25%',
        'Enhanced customer satisfaction'
      ]
    },
    learnMoreLinks: [
      {
        text: 'AI Business Benefits',
        url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-in-2023-generative-ais-breakout-year'
      }
    ],
    ctaText: 'Discover AI Solutions for Your Business'
  }
}

// Validate popup content structure and provide safe fallbacks
const validatePopupContent = (content: any, serviceId: string): AIServicePopupContent => {
  try {
    if (!content || typeof content !== 'object') {
      if (import.meta.env.DEV) {
        console.warn(`AIServicePopup: Invalid content structure for service ${serviceId}:`, content)
      }
      return getFallbackContent('invalid content structure')
    }

    // Create a validated content object with fallbacks for missing properties
    const validatedContent: AIServicePopupContent = {
      title: (typeof content.title === 'string' && content.title.trim()) 
        ? content.title 
        : `AI Solutions 🤖`,
      
      whyItMatters: (typeof content.whyItMatters === 'string' && content.whyItMatters.trim()) 
        ? content.whyItMatters 
        : 'AI solutions can transform your business operations and drive growth.',
      
      statistics: Array.isArray(content.statistics) && content.statistics.length > 0
        ? content.statistics.filter(stat => typeof stat === 'string' && stat.trim())
        : ['AI can improve business efficiency significantly'],
      
      realCase: validateRealCase(content.realCase, serviceId),
      
      learnMoreLinks: validateLearnMoreLinks(content.learnMoreLinks, serviceId),
      
      ctaText: (typeof content.ctaText === 'string' && content.ctaText.trim()) 
        ? content.ctaText 
        : 'Get Started with AI Solutions'
    }

    // Log validation warnings in development
    if (import.meta.env.DEV) {
      const warnings: string[] = []
      
      if (content.title !== validatedContent.title) warnings.push('title')
      if (content.whyItMatters !== validatedContent.whyItMatters) warnings.push('whyItMatters')
      if (JSON.stringify(content.statistics) !== JSON.stringify(validatedContent.statistics)) warnings.push('statistics')
      if (content.ctaText !== validatedContent.ctaText) warnings.push('ctaText')
      
      if (warnings.length > 0) {
        console.warn(`AIServicePopup: Used fallbacks for ${serviceId} properties:`, warnings)
      }
    }

    return validatedContent
  } catch (error) {
    console.error(`AIServicePopup: Error validating content for ${serviceId}:`, error)
    return getFallbackContent('validation error')
  }
}

// Validate real case structure
const validateRealCase = (realCase: any, serviceId: string): PopupRealCase => {
  if (!realCase || typeof realCase !== 'object') {
    if (import.meta.env.DEV) {
      console.warn(`AIServicePopup: Invalid realCase for ${serviceId}, using fallback`)
    }
    return {
      company: 'Enterprise Success Story',
      description: 'A leading company implemented AI solutions to optimize their operations.',
      metrics: ['Improved efficiency by 40%', 'Reduced costs by 25%']
    }
  }

  return {
    company: (typeof realCase.company === 'string' && realCase.company.trim()) 
      ? realCase.company 
      : 'Enterprise Success Story',
    
    description: (typeof realCase.description === 'string' && realCase.description.trim()) 
      ? realCase.description 
      : 'A company successfully implemented AI solutions.',
    
    metrics: Array.isArray(realCase.metrics) && realCase.metrics.length > 0
      ? realCase.metrics.filter(metric => typeof metric === 'string' && metric.trim())
      : ['Improved efficiency significantly']
  }
}

// Validate learn more links structure
const validateLearnMoreLinks = (links: any, serviceId: string): PopupLearnMoreLink[] => {
  if (!Array.isArray(links) || links.length === 0) {
    if (import.meta.env.DEV) {
      console.warn(`AIServicePopup: Invalid learnMoreLinks for ${serviceId}, using fallback`)
    }
    return [{
      text: 'AI Business Benefits',
      url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-in-2023-generative-ais-breakout-year'
    }]
  }

  const validLinks = links
    .filter(link => {
      const isValid = link && 
        typeof link === 'object' && 
        typeof link.text === 'string' && 
        link.text.trim() &&
        typeof link.url === 'string' && 
        link.url.trim() &&
        (link.url.startsWith('http://') || link.url.startsWith('https://'))
      
      if (!isValid && import.meta.env.DEV) {
        console.warn(`AIServicePopup: Invalid link in ${serviceId}:`, link)
      }
      
      return isValid
    })
    .map(link => ({
      text: link.text.trim(),
      url: link.url.trim()
    }))

  return validLinks.length > 0 ? validLinks : [{
    text: 'AI Business Benefits',
    url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-in-2023-generative-ais-breakout-year'
  }]
}

// Computed property to get popup content based on service ID and current language with comprehensive fallback system
const popupContent = computed((): AIServicePopupContent => {
  try {
    // Validate service ID parameter
    if (!props.serviceId) {
      if (import.meta.env.DEV) {
        console.warn('AIServicePopup: No service ID provided for popup')
      }
      return getFallbackContent('no service ID provided')
    }

    if (typeof props.serviceId !== 'string') {
      if (import.meta.env.DEV) {
        console.warn('AIServicePopup: Invalid service ID type:', typeof props.serviceId)
      }
      return getFallbackContent('invalid service ID type')
    }
    
    // Map service ID to popup service ID using the mapping
    const popupServiceId = SERVICE_POPUP_MAPPING[props.serviceId as keyof typeof SERVICE_POPUP_MAPPING] as PopupServiceId
    
    if (!popupServiceId) {
      if (import.meta.env.DEV) {
        console.warn(`AIServicePopup: No popup mapping found for service ID: ${props.serviceId}`)
        console.warn('AIServicePopup: Available mappings:', Object.keys(SERVICE_POPUP_MAPPING))
      }
      return getFallbackContent(`no mapping for service ID: ${props.serviceId}`)
    }
    
    // Get translations with error handling
    let translations
    try {
      translations = currentTranslations.value
      if (!translations || typeof translations !== 'object') {
        throw new Error('Invalid translations object')
      }
    } catch (translationError) {
      console.error('AIServicePopup: Error accessing translations:', translationError)
      return getFallbackContent('translation access error')
    }
    
    // Try to get content from current language
    let popupData = null
    try {
      popupData = translations.popups?.aiServices?.[popupServiceId]
    } catch (error) {
      console.error(`AIServicePopup: Error accessing popup data for ${popupServiceId}:`, error)
    }
    
    // If no content in current language, try English fallback
    if (!popupData && currentLanguage.value === 'es') {
      try {
        const englishPopupData = en.popups?.aiServices?.[popupServiceId]
        if (englishPopupData) {
          if (import.meta.env.DEV) {
            console.warn(`AIServicePopup: Using English fallback for missing Spanish popup content: ${popupServiceId}`)
          }
          return validatePopupContent(englishPopupData, popupServiceId)
        }
      } catch (englishFallbackError) {
        console.error('AIServicePopup: Error accessing English fallback:', englishFallbackError)
      }
    }
    
    // If still no content, use fallback
    if (!popupData) {
      if (import.meta.env.DEV) {
        console.warn(`AIServicePopup: Missing popup content for service: ${popupServiceId} in language: ${currentLanguage.value}`)
        
        // Check if translations structure exists at all
        if (!translations.popups) {
          console.warn('AIServicePopup: No popups section in translations')
        } else if (!translations.popups.aiServices) {
          console.warn('AIServicePopup: No aiServices section in popups translations')
        } else {
          console.warn('AIServicePopup: Available services in translations:', Object.keys(translations.popups.aiServices))
        }
      }
      return getFallbackContent(`missing content for ${popupServiceId}`)
    }
    
    // Validate and return the content
    return validatePopupContent(popupData, popupServiceId)
    
  } catch (error) {
    console.error('AIServicePopup: Unexpected error loading popup content:', error)
    return getFallbackContent('unexpected error')
  }
})

// Computed property to get the mapped popup service ID
const mappedServiceId = computed((): PopupServiceId | null => {
  if (!props.serviceId) return null
  return SERVICE_POPUP_MAPPING[props.serviceId as keyof typeof SERVICE_POPUP_MAPPING] || null
})

// Performance monitoring functions
const startPerformanceTimer = (metric: keyof typeof performanceMetrics.value): number => {
  return performance.now()
}

const endPerformanceTimer = (startTime: number, metric: keyof typeof performanceMetrics.value): void => {
  const endTime = performance.now()
  const duration = endTime - startTime
  performanceMetrics.value[metric] = duration
  
  if (import.meta.env.DEV) {
    console.log(`AIServicePopup Performance - ${metric}: ${duration.toFixed(2)}ms`)
    
    // Log warning if performance is below target
    if (metric === 'openTime' && duration > 200) {
      console.warn(`AIServicePopup: Open time (${duration.toFixed(2)}ms) exceeds 200ms target`)
    }
  }
}

// Lazy content loading with performance monitoring
const loadContent = async (): Promise<void> => {
  const startTime = startPerformanceTimer('contentLoadTime')
  
  try {
    // Small delay to allow popup animation to start smoothly
    await new Promise(resolve => setTimeout(resolve, contentLoadDelay))
    shouldLoadContent.value = true
    
    // Wait for DOM update
    await nextTick()
    
    endPerformanceTimer(startTime, 'contentLoadTime')
  } catch (error) {
    console.error('AIServicePopup: Error loading content:', error)
    // Ensure content loads even on error
    shouldLoadContent.value = true
  }
}

// Watch for popup open/close with performance monitoring
watch(() => props.isOpen, async (newValue) => {
  if (newValue) {
    const openStartTime = startPerformanceTimer('openTime')
    
    try {
      // Reset content loading state
      shouldLoadContent.value = false
      
      // Start content loading
      await loadContent()
      
      endPerformanceTimer(openStartTime, 'openTime')
      
      // Log complete performance metrics in development
      if (import.meta.env.DEV) {
        console.log('AIServicePopup Performance Summary:', {
          openTime: `${performanceMetrics.value.openTime.toFixed(2)}ms`,
          contentLoadTime: `${performanceMetrics.value.contentLoadTime.toFixed(2)}ms`,
          serviceId: props.serviceId
        })
      }
    } catch (error) {
      console.error('AIServicePopup: Error during popup open:', error)
      // Ensure content loads even on error
      shouldLoadContent.value = true
    }
  } else {
    // Reset content when closing for better performance on next open
    shouldLoadContent.value = false
  }
})

const handleClose = (): void => {
  try {
    emit('close')
    if (import.meta.env.DEV) {
      console.log('AIServicePopup: Close event emitted')
    }
  } catch (error) {
    console.error('AIServicePopup: Error emitting close event:', error)
  }
}

const handleCtaClick = (): void => {
  try {
    if (!props.serviceId) {
      if (import.meta.env.DEV) {
        console.warn('AIServicePopup: CTA clicked but no serviceId available')
      }
      emit('close')
      return
    }

    if (typeof props.serviceId !== 'string') {
      if (import.meta.env.DEV) {
        console.warn('AIServicePopup: CTA clicked with invalid serviceId type:', typeof props.serviceId)
      }
      emit('close')
      return
    }

    // Close popup first
    emit('close')
    
    // Get service title for better message
    const serviceTitle = popupContent.value?.title || 'AI Solutions'
    
    // Open Calendly directly with pre-filled message
    const CALENDLY_URL = 'https://calendly.com/agency-skylos-solutions'
    const message = `I am interested in ${serviceTitle}.

Service Type: ${props.serviceId}`
    
    const url = `${CALENDLY_URL}?a1=${encodeURIComponent(message)}`
    window.open(url, '_blank')
    
    if (import.meta.env.DEV) {
      console.log('AIServicePopup: Opening Calendly for service:', props.serviceId)
    }
  } catch (error) {
    console.error('AIServicePopup: Error handling CTA click:', error)
    try {
      emit('close')
    } catch (closeError) {
      console.error('AIServicePopup: Error emitting close after CTA error:', closeError)
    }
  }
}

const handleCtaKeydown = (event: KeyboardEvent): void => {
  try {
    // Handle Enter and Space key for accessibility
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleCtaClick()
    }
  } catch (error) {
    console.error('AIServicePopup: Error handling CTA keydown:', error)
  }
}

const handleExternalLinkClick = (url: string, linkText: string): void => {
  try {
    // Validate URL parameter
    if (!url || typeof url !== 'string') {
      if (import.meta.env.DEV) {
        console.warn('AIServicePopup: Invalid URL for external link click:', url)
      }
      return
    }

    // Validate URL format
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      if (import.meta.env.DEV) {
        console.warn('AIServicePopup: External link URL does not start with http(s):', url)
      }
      return
    }

    // Analytics or tracking could be added here
    if (import.meta.env.DEV) {
      console.log('AIServicePopup: External link clicked:', { 
        url, 
        linkText: linkText || 'unknown', 
        serviceId: props.serviceId 
      })
    }
    
    // Ensure the link opens in a new tab (redundant with target="_blank" but good for safety)
    // The browser will handle the actual navigation due to target="_blank"
  } catch (error) {
    console.error('AIServicePopup: Error handling external link click:', error)
  }
}

const handleLinkKeydown = (event: KeyboardEvent, url: string, linkText: string): void => {
  try {
    // Handle Enter key for accessibility (Space is handled by browser for links)
    if (event.key === 'Enter') {
      event.preventDefault()
      
      // Validate URL before opening
      if (!url || typeof url !== 'string') {
        if (import.meta.env.DEV) {
          console.warn('AIServicePopup: Invalid URL for keyboard link navigation:', url)
        }
        return
      }

      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        if (import.meta.env.DEV) {
          console.warn('AIServicePopup: Link URL does not start with http(s):', url)
        }
        return
      }
      
      // Open link in new tab programmatically
      const newWindow = window.open(url, '_blank', 'noopener,noreferrer')
      
      if (!newWindow) {
        if (import.meta.env.DEV) {
          console.warn('AIServicePopup: Failed to open new window for URL:', url)
        }
      } else {
        handleExternalLinkClick(url, linkText)
      }
    }
  } catch (error) {
    console.error('AIServicePopup: Error handling link keydown:', error)
  }
}
</script>

<style scoped>
.ai-service-popup {
  width: 600px;
  max-width: 100%;
  background: transparent;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  contain: layout style;
}

/* Header Styles */
.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 2rem 2rem 1rem 2rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  background: transparent;
  contain: layout style;
  will-change: auto;
}

.popup-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  line-height: 1.3;
  flex: 1;
  padding-right: 1rem;
}

.close-button {
  background: rgba(0, 0, 0, 0.05);
  border: none;
  padding: 0.5rem;
  cursor: pointer;
  color: #4b5563;
  border-radius: 50%; /* Circle close button */
  width: 32px;
  height: 32px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  will-change: transform, background-color;
  transform: translateZ(0);
}

.close-button:hover {
  background-color: #f3f4f6;
  color: #1f2937; /* Improved contrast ratio */
  transform: scale(1.05);
}

.close-button:focus {
  outline: 3px solid #2563eb; /* Improved contrast and thickness */
  outline-offset: 2px;
}

.close-button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
  background-color: #f3f4f6;
}

.close-button:active {
  transform: scale(0.95);
}

/* Main Content Styles */
.popup-content {
  padding: 1.5rem 2rem;
  max-height: 60vh;
  overflow-y: auto;
  /* Performance optimizations */
  contain: layout style;
  /* Smooth scrolling */
  scroll-behavior: smooth;
  /* Optimize scrolling performance */
  overscroll-behavior: contain;
}

.content-section {
  margin-bottom: 2rem;
}

.content-section:last-child {
  margin-bottom: 0;
}

.section-title {
  margin: 0 0 1rem 0;
  font-size: 0.85rem;
  font-weight: 700;
  color: #4b5563; /* Dark gray for headers */
  text-transform: uppercase;
  letter-spacing: 1px; /* Airy tracking */
}

.section-text {
  margin: 0 0 1.5rem 0;
  font-size: 1.05rem;
  line-height: 1.6;
  color: #374151;
}

/* Statistics List - Control Center Widgets */
.statistics-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 1rem;
}

.statistic-item {
  padding: 1rem;
  background: rgba(255, 255, 255, 0.6); /* Glass widget */
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 16px; /* Widget squircle */
  font-size: 0.95rem;
  color: #1f2937;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03); /* Subtle float */
  transition: all 0.2s ease;
  will-change: transform;
  transform: translateZ(0);
  display: flex;
  align-items: center;
}

.statistic-item::before {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  background: var(--color-secondary);
  border-radius: 50%;
  margin-right: 12px;
  flex-shrink: 0;
}

.statistic-item:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);
}

.statistic-item:last-child {
  margin-bottom: 0;
}

/* Metrics List - Cleaner Look */
.metrics-list {
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

.metric-item {
  padding: 0.75rem 1rem;
  font-size: 1rem;
  color: #059669;
  font-weight: 600;
  background: rgba(16, 185, 129, 0.05); /* Very subtle tint */
  border-radius: 12px;
  display: flex;
  align-items: center;
}

.metric-item::before {
  content: '✓';
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background: #10b981;
  color: white;
  border-radius: 50%;
  font-size: 12px;
  margin-right: 12px;
  flex-shrink: 0;
}

/* Links List */
.links-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.link-item {
  margin-bottom: 0.75rem;
}

.link-item:last-child {
  margin-bottom: 0;
}

.external-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #3b82f6;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease;
  border: 1px solid transparent;
  /* Performance optimizations */
  will-change: transform, background-color;
  transform: translateZ(0);
}

.external-link:hover {
  background-color: #eff6ff;
  color: #1d4ed8;
  text-decoration: underline;
  transform: translateY(-1px);
}

.external-link:focus {
  outline: 3px solid #2563eb; /* Improved contrast and thickness */
  outline-offset: 2px;
  background-color: #eff6ff;
}

.external-link:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
  background-color: #eff6ff;
}

.external-icon {
  flex-shrink: 0;
  opacity: 0.7;
  transition: opacity 0.2s ease;
}

.external-link:hover .external-icon {
  opacity: 1;
}

/* Footer Styles */
/* Footer Styles */
.popup-footer {
  padding: 1.5rem 2rem 2rem 2rem;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  background: transparent;
}

.cta-button {
  width: 100%;
  background: var(--color-secondary);
  color: white;
  border: none;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 9999px; /* Pill shape */
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
  position: relative;
  overflow: hidden;
  will-change: transform, box-shadow;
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
  background: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: 0 8px 15px -3px rgba(59, 130, 246, 0.4);
}

.cta-button:focus {
  outline: 3px solid #93c5fd; /* Improved thickness */
  outline-offset: 2px;
}

.cta-button:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px #1d4ed8, 0 8px 15px -3px rgba(59, 130, 246, 0.4);
}

.cta-button:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px -1px rgba(59, 130, 246, 0.3);
}

/* Responsive Design */
@media (max-width: 768px) {
  .ai-service-popup {
    max-width: 95vw;
    border-radius: 8px;
  }
  
  .popup-header {
    padding: 1.5rem 1.5rem 1rem 1.5rem;
  }
  
  .popup-title {
    font-size: 1.25rem;
  }
  
  .popup-content {
    padding: 1rem 1.5rem;
    max-height: 70vh;
  }
  
  .popup-footer {
    padding: 1rem 1.5rem 1.5rem 1.5rem;
  }
  
  .content-section {
    margin-bottom: 1.5rem;
  }
  
  .section-title {
    font-size: 1rem;
  }
  
  .section-text {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .popup-header {
    padding: 1rem 1rem 0.75rem 1rem;
  }
  
  .popup-title {
    font-size: 1.125rem;
    padding-right: 0.5rem;
  }
  
  .popup-content {
    padding: 0.75rem 1rem;
    max-height: 75vh;
  }
  
  .popup-footer {
    padding: 0.75rem 1rem 1rem 1rem;
  }
  
  .statistic-item {
    padding: 0.5rem 0.75rem;
    font-size: 0.9rem;
  }
  
  .external-link {
    font-size: 0.9rem;
    padding: 0.375rem 0.5rem;
  }
  
  .cta-button {
    padding: 0.875rem 1rem;
    font-size: 0.95rem;
  }
}

/* Enhanced High Contrast Mode */
@media (prefers-contrast: high) {
  .ai-service-popup {
    border: 3px solid currentColor;
  }
  
  .popup-header {
    background: white;
    border-bottom: 3px solid #000;
  }
  
  .popup-title,
  .section-title {
    color: #000;
  }
  
  .close-button {
    color: #000;
    border: 2px solid #000;
    background: white;
  }
  
  .close-button:hover,
  .close-button:focus {
    background: #000;
    color: #fff;
  }
  
  .section-text {
    color: #000;
  }
  
  .statistic-item {
    background: #fff;
    border: 2px solid #000;
    color: #000;
  }
  
  .metric-item {
    color: #000;
  }
  
  .metric-item::before {
    color: #000;
  }
  
  .external-link {
    color: #0000ee;
    border: 2px solid #0000ee;
    background: white;
  }
  
  .external-link:hover,
  .external-link:focus {
    background: #0000ee;
    color: white;
  }
  
  .cta-button {
    background: #000;
    color: #fff;
    border: 3px solid #000;
  }
  
  .cta-button:hover,
  .cta-button:focus {
    background: #fff;
    color: #000;
    border: 3px solid #000;
  }
  
  .loading-spinner {
    border: 3px solid #000;
    border-top: 3px solid #666;
  }
}

/* Reduced Motion Support */
@media (prefers-reduced-motion: reduce) {
  .ai-service-popup,
  .close-button,
  .statistic-item,
  .external-link,
  .cta-button,
  .loading-spinner {
    transition: none !important;
    animation: none !important;
  }
  
  .statistic-item:hover,
  .external-link:hover,
  .cta-button:hover,
  .close-button:hover {
    transform: none !important;
  }
  
  .loading-spinner {
    border: 3px solid #e5e7eb;
    border-top: 3px solid #3b82f6;
    border-radius: 50%;
    /* Static loading indicator for reduced motion */
    animation: none;
  }
  
  .loading-spinner::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 8px;
    height: 8px;
    background: #3b82f6;
    border-radius: 50%;
    transform: translate(-50%, -50%);
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  .ai-service-popup {
    background: #1f2937;
    color: #f9fafb;
  }
  
  .popup-header {
    background: linear-gradient(135deg, #374151 0%, #1f2937 100%);
    border-bottom-color: #4b5563;
  }
  
  .popup-title {
    color: #f9fafb;
  }
  
  .close-button {
    color: #d1d5db;
  }
  
  .close-button:hover {
    background-color: #4b5563;
    color: #f9fafb;
  }
  
  .section-title {
    color: #f9fafb;
  }
  
  .section-text {
    color: #d1d5db;
  }
  
  .statistic-item {
    background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%);
    border-left-color: #60a5fa;
    color: #dbeafe;
  }
  
  .metric-item {
    color: #34d399;
  }
  
  .metric-item::before {
    color: #10b981;
  }
  
  .external-link {
    color: #60a5fa;
  }
  
  .external-link:hover {
    background-color: #1e3a8a;
    color: #93c5fd;
  }
  
  .popup-footer {
    background: #374151;
    border-top-color: #4b5563;
  }
  
  .cta-button {
    background: linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%);
  }
  
  .cta-button:hover {
    background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
  }
}

/* Enhanced Focus Visible Support for all interactive elements */
*:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}

/* Specific focus styles for different element types */
.close-button:focus-visible {
  outline-color: #dc2626; /* Red for close action */
}

.external-link:focus-visible {
  outline-color: #2563eb; /* Blue for external links */
}

.cta-button:focus-visible {
  outline-color: #93c5fd; /* Light blue for primary action */
}

/* High contrast focus indicators */
@media (prefers-contrast: high) {
  *:focus-visible {
    outline: 3px solid currentColor;
    outline-offset: 2px;
  }
}

/* Screen Reader Only Text */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Content Loading Styles */
.content-loading {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 200px;
  padding: 2rem;
  gap: 1rem;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e5e7eb;
  border-top: 3px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  /* Performance optimizations */
  will-change: transform;
  transform: translateZ(0);
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Optimize keyframe animation for 60fps */
@media (prefers-reduced-motion: no-preference) {
  .loading-spinner {
    animation-timing-function: linear;
    animation-fill-mode: both;
  }
}

/* Custom scrollbar for popup content */
.popup-content::-webkit-scrollbar {
  width: 6px;
}

.popup-content::-webkit-scrollbar-track {
  background: transparent;
}

.popup-content::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}

.popup-content::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}

@media (prefers-color-scheme: dark) {
  .popup-content::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
  }
  
  .popup-content::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
  }
}
</style>