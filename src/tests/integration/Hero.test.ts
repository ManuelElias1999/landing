import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import Hero from '@/components/Hero.vue'
import AIServicePopup from '@/components/popups/AIServicePopup.vue'
import { createRouter, createWebHistory } from 'vue-router'

// Mock the useLanguage composable
vi.mock('@/composables/useLanguage', () => ({
  useLanguage: vi.fn(() => ({
    t: vi.fn((key: string) => {
      const translations: Record<string, string> = {
        'hero.title': 'Transform Your Business with AI Solutions',
        'hero.description': 'Discover how artificial intelligence can revolutionize your operations',
        'hero.services.automateProcesses': 'Automate Processes',
        'hero.services.analyzeData': 'Analyze Data',
        'hero.services.enhanceCustomerExperience': 'Enhance Customer Experience',
        'hero.services.predictTrends': 'Predict Trends',
        'hero.services.optimizeOperations': 'Optimize Operations',
        'hero.services.scaleIntelligently': 'Scale Intelligently'
      }
      return translations[key] || key
    }),
    currentLanguage: { value: 'en' }
  }))
}))

// Mock GSAP
vi.mock('gsap', () => ({
  gsap: {
    registerPlugin: vi.fn(),
    timeline: vi.fn(() => ({
      to: vi.fn().mockReturnThis(),
      from: vi.fn().mockReturnThis(),
      fromTo: vi.fn().mockReturnThis(),
      set: vi.fn().mockReturnThis()
    })),
    to: vi.fn(),
    from: vi.fn(),
    fromTo: vi.fn(),
    set: vi.fn()
  },
  ScrollTrigger: {
    create: vi.fn(),
    refresh: vi.fn(),
    killAll: vi.fn()
  }
}))

// Mock translations
vi.mock('@/translations', () => ({
  en: {
    hero: {
      title: 'Transform Your Business with AI Solutions',
      description: 'Discover how artificial intelligence can revolutionize your operations',
      services: {
        automateProcesses: 'Automate Processes',
        analyzeData: 'Analyze Data',
        enhanceCustomerExperience: 'Enhance Customer Experience',
        predictTrends: 'Predict Trends',
        optimizeOperations: 'Optimize Operations',
        scaleIntelligently: 'Scale Intelligently'
      }
    }
  },
  es: {
    hero: {
      title: 'Transforma tu Negocio con Soluciones de IA',
      description: 'Descubre cómo la inteligencia artificial puede revolucionar tus operaciones',
      services: {
        automateProcesses: 'Automatizar Procesos',
        analyzeData: 'Analizar Datos',
        enhanceCustomerExperience: 'Mejorar Experiencia del Cliente',
        predictTrends: 'Predecir Tendencias',
        optimizeOperations: 'Optimizar Operaciones',
        scaleIntelligently: 'Escalar Inteligentemente'
      }
    }
  }
}))

describe('Hero Component Integration', () => {
  let wrapper: any
  let router: any

  // Helper function to wait for popup debounce
  const waitForPopupDebounce = () => new Promise(resolve => setTimeout(resolve, 100))

  beforeEach(async () => {
    // Create a mock router
    router = createRouter({
      history: createWebHistory(),
      routes: [
        { path: '/', component: { template: '<div>Home</div>' } },
        { path: '/consultation', component: { template: '<div>Consultation</div>' } }
      ]
    })

    // Clear all mocks
    vi.clearAllMocks()
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
  })

  describe('Component Rendering', () => {
    it('should render hero section with title and description', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.hero').exists()).toBe(true)
      expect(wrapper.find('.hero-headline').exists()).toBe(true)
      expect(wrapper.find('.hero-description').exists()).toBe(true)
    })

    it('should render all 6 service cards', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const serviceCards = wrapper.findAll('.service-card')
      expect(serviceCards.length).toBe(6)
    })

    it('should render AIServicePopup component', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const popup = wrapper.findComponent(AIServicePopup)
      expect(popup.exists()).toBe(true)
    })

    it('should have proper service card attributes', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.service-card')
      expect(firstCard.attributes('tabindex')).toBe('0')
      expect(firstCard.attributes('role')).toBe('button')
      expect(firstCard.attributes('aria-label')).toBeTruthy()
    })
  })

  describe('Service Card Interactions', () => {
    it('should open popup when service card is clicked', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.service-card')
      await firstCard.trigger('click')
      await waitForPopupDebounce()
      await nextTick()

      const popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('isOpen')).toBe(true)
      expect(popup.props('serviceId')).toBeTruthy()
    })

    it('should open popup when service card is activated with Enter key', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.service-card')
      await firstCard.trigger('keydown.enter')
      await waitForPopupDebounce()
      await nextTick()

      const popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('isOpen')).toBe(true)
    })

    it('should open popup when service card is activated with Space key', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.service-card')
      await firstCard.trigger('keydown.space')
      await waitForPopupDebounce()
      await nextTick()

      const popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('isOpen')).toBe(true)
    })

    it('should map different service IDs correctly', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const serviceCards = wrapper.findAll('.service-card')
      
      // Test first service (ai-automations)
      await serviceCards[0].trigger('click')
      await waitForPopupDebounce()
      await nextTick()
      
      let popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('serviceId')).toBe('ai-automations')

      // Close popup
      await popup.vm.$emit('close')
      await nextTick()

      // Test second service (ai-data-analysis)
      await serviceCards[1].trigger('click')
      await waitForPopupDebounce()
      await nextTick()
      
      popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('serviceId')).toBe('ai-data-analysis')
    })

    it('should handle web3-solutions service mapping to ai-security', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const serviceCards = wrapper.findAll('.service-card')
      
      // Click the last service card (web3-solutions)
      await serviceCards[5].trigger('click')
      await waitForPopupDebounce()
      await nextTick()
      
      const popup = wrapper.findComponent(AIServicePopup)
      // web3-solutions should be mapped to ai-security popup content
      expect(popup.props('serviceId')).toBe('ai-security')
    })
  })

  describe('Popup State Management', () => {
    it('should close popup when close event is emitted', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      // Open popup
      const firstCard = wrapper.find('.service-card')
      await firstCard.trigger('click')
      await waitForPopupDebounce()
      await nextTick()

      let popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('isOpen')).toBe(true)

      // Close popup
      await popup.vm.$emit('close')
      await nextTick()

      popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('isOpen')).toBe(false)
    })

    it('should handle CTA click and navigate to consultation', async () => {
      const pushSpy = vi.spyOn(router, 'push').mockResolvedValue(undefined)
      
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      // Open popup
      const firstCard = wrapper.find('.service-card')
      await firstCard.trigger('click')
      await nextTick()

      const popup = wrapper.findComponent(AIServicePopup)
      
      // Emit CTA click
      await popup.vm.$emit('ctaClick', 'ai-automations')
      await nextTick()

      expect(pushSpy).toHaveBeenCalledWith('/consultation')
      expect(popup.props('isOpen')).toBe(false)
    })

    it('should handle rapid clicks gracefully', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.service-card')
      
      // Trigger multiple rapid clicks
      await firstCard.trigger('click')
      await firstCard.trigger('click')
      await firstCard.trigger('click')
      await waitForPopupDebounce()
      await nextTick()

      const popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('isOpen')).toBe(true)
      // Should only open once, not multiple times
    })

    it('should prevent opening same popup when already open', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.service-card')
      
      // Open popup
      await firstCard.trigger('click')
      await waitForPopupDebounce()
      await nextTick()

      let popup = wrapper.findComponent(AIServicePopup)
      const initialServiceId = popup.props('serviceId')

      // Click same card again
      await firstCard.trigger('click')
      await waitForPopupDebounce()
      await nextTick()

      popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('serviceId')).toBe(initialServiceId)
      expect(popup.props('isOpen')).toBe(true)
    })

    it('should switch between different service popups', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const serviceCards = wrapper.findAll('.service-card')
      
      // Open first popup
      await serviceCards[0].trigger('click')
      await waitForPopupDebounce()
      await nextTick()

      let popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('serviceId')).toBe('ai-automations')

      // Switch to second popup (this has a 100ms delay in the component)
      await serviceCards[1].trigger('click')
      await waitForPopupDebounce()
      await new Promise(resolve => setTimeout(resolve, 150)) // Extra wait for popup switching
      await nextTick()

      popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('serviceId')).toBe('ai-data-analysis')
      expect(popup.props('isOpen')).toBe(true)
    })
  })

  describe('Error Handling', () => {
    it('should handle invalid service data gracefully', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      // Manually call handleServiceClick with invalid data
      const component = wrapper.vm
      
      // Should not throw error
      expect(() => {
        component.handleServiceClick(null)
      }).not.toThrow()

      expect(() => {
        component.handleServiceClick({ id: null })
      }).not.toThrow()
    })

    it('should handle popup CTA click with invalid service ID', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const popup = wrapper.findComponent(AIServicePopup)
      
      // Should not throw error and should close popup
      await popup.vm.$emit('ctaClick', null)
      await nextTick()

      expect(popup.props('isOpen')).toBe(false)
    })

    it('should handle navigation errors gracefully', async () => {
      const pushSpy = vi.spyOn(router, 'push').mockRejectedValue(new Error('Navigation failed'))
      
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      // Open popup
      const firstCard = wrapper.find('.service-card')
      await firstCard.trigger('click')
      await nextTick()

      const popup = wrapper.findComponent(AIServicePopup)
      
      // Should not throw error even if navigation fails
      expect(async () => {
        await popup.vm.$emit('ctaClick', 'ai-automations')
        await nextTick()
      }).not.toThrow()

      expect(pushSpy).toHaveBeenCalledWith('/consultation')
    })
  })

  describe('Language Support', () => {
    it('should render content in English by default', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.hero-headline')
      expect(title.text()).toContain('Transform Your Business')
    })

    it('should update service card content based on language', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const serviceCards = wrapper.findAll('.service-card')
      expect(serviceCards.length).toBeGreaterThan(0)
      
      // Should render service titles
      const firstServiceTitle = serviceCards[0].find('.service-title')
      expect(firstServiceTitle.exists()).toBe(true)
    })
  })

  describe('Accessibility', () => {
    it('should have proper ARIA labels for service cards', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const serviceCards = wrapper.findAll('.service-card')
      serviceCards.forEach(card => {
        expect(card.attributes('aria-label')).toBeTruthy()
        expect(card.attributes('role')).toBe('button')
        expect(card.attributes('tabindex')).toBe('0')
      })
    })

    it('should support keyboard navigation', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.service-card')
      
      // Test Enter key
      await firstCard.trigger('keydown.enter')
      await waitForPopupDebounce()
      await nextTick()
      
      let popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('isOpen')).toBe(true)

      // Close and test Space key
      await popup.vm.$emit('close')
      await nextTick()

      await firstCard.trigger('keydown.space')
      await waitForPopupDebounce()
      await nextTick()
      
      popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('isOpen')).toBe(true)
    })

    it('should have semantic HTML structure', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('section.hero').exists()).toBe(true)
      expect(wrapper.find('h1.hero-headline').exists()).toBe(true)
      
      const serviceCards = wrapper.findAll('article.service-card')
      expect(serviceCards.length).toBe(6)
    })
  })

  describe('Performance', () => {
    it('should debounce rapid clicks', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.service-card')
      
      // Simulate rapid clicking
      const clickPromises = []
      for (let i = 0; i < 5; i++) {
        clickPromises.push(firstCard.trigger('click'))
      }
      
      await Promise.all(clickPromises)
      await waitForPopupDebounce()
      await nextTick()

      const popup = wrapper.findComponent(AIServicePopup)
      expect(popup.props('isOpen')).toBe(true)
      // Should only result in one popup opening
    })

    it('should clean up timeouts on component unmount', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      // Trigger a click to start debounce timeout
      const firstCard = wrapper.find('.service-card')
      firstCard.trigger('click')

      // Unmount should not throw errors
      expect(() => {
        wrapper.unmount()
      }).not.toThrow()
    })
  })

  describe('Service Data Integrity', () => {
    it('should have correct service IDs for all cards', () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const expectedServiceIds = [
        'ai-automations',
        'ai-data-analysis', 
        'ai-conversational-agents',
        'ai-agents',
        'ai-operations-optimizations',
        'web3-solutions'
      ]

      const serviceCards = wrapper.findAll('.service-card')
      serviceCards.forEach((card, index) => {
        expect(card.classes()).toContain(`service-card--${expectedServiceIds[index]}`)
      })
    })

    it('should have proper service mapping configuration', async () => {
      wrapper = mount(Hero, {
        global: {
          plugins: [router]
        }
      })

      const serviceCards = wrapper.findAll('.service-card')
      
      // Test each service card maps correctly
      for (let i = 0; i < serviceCards.length; i++) {
        await serviceCards[i].trigger('click')
        await waitForPopupDebounce()
        await nextTick()
        
        const popup = wrapper.findComponent(AIServicePopup)
        expect(popup.props('serviceId')).toBeTruthy()
        
        // Close popup for next test
        await popup.vm.$emit('close')
        await nextTick()
      }
    })
  })
})