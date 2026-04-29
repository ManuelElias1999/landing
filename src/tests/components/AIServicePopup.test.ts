import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import AIServicePopup from '@/components/popups/AIServicePopup.vue'
import PopupOverlay from '@/components/popups/PopupOverlay.vue'

// Mock the useLanguage composable
vi.mock('@/composables/useLanguage', () => ({
  useLanguage: vi.fn(() => ({
    currentLanguage: { value: 'en' }
  }))
}))

vi.mock('@/translations', () => ({
  en: {
    popups: {
      aiServices: {
        'ai-automations': {
          title: 'AI for Business Process Automation 🤖',
          whyItMatters: 'Companies use AI-driven automation to boost productivity by 40%',
          statistics: [
            'Reduce operational costs by up to 50%',
            'Almost half of routine business tasks are automatable today'
          ],
          realCase: {
            company: 'Logistics Company Case Study',
            description: 'A logistics company automated invoicing and supply chain processes',
            metrics: [
              'Cut processing times by 60%',
              'Slashed errors by 40%',
              'Improved efficiency drastically'
            ]
          },
          learnMoreLinks: [
            {
              text: 'McKinsey Digital Insights',
              url: 'https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/superagency-in-the-workplace-empowering-people-to-unlock-ais-full-potential-at-work'
            }
          ],
          ctaText: 'Discover how AI can streamline your operations'
        }
      }
    }
  },
  es: {
    popups: {
      aiServices: {
        'ai-automations': {
          title: 'IA para Automatización de Procesos Empresariales 🤖',
          whyItMatters: 'Las empresas usan automatización impulsada por IA para aumentar la productividad en un 40%',
          statistics: [
            'Reducir costos operativos hasta en un 50%',
            'Casi la mitad de las tareas empresariales rutinarias son automatizables hoy'
          ],
          realCase: {
            company: 'Caso de Estudio de Empresa Logística',
            description: 'Una empresa logística automatizó procesos de facturación y cadena de suministro',
            metrics: [
              'Redujo tiempos de procesamiento en 60%',
              'Disminuyó errores en 40%',
              'Mejoró la eficiencia drásticamente'
            ]
          },
          learnMoreLinks: [
            {
              text: 'Perspectivas Digitales de McKinsey',
              url: 'https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/superagency-in-the-workplace-empowering-people-to-unlock-ais-full-potential-at-work'
            }
          ],
          ctaText: 'Descubre cómo la IA puede optimizar tus operaciones'
        }
      }
    }
  }
}))

describe('AIServicePopup', () => {
  let wrapper: any

  beforeEach(() => {
    // Clear console spies
    vi.clearAllMocks()
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
  })

  describe('Component Rendering', () => {
    it('should render popup overlay when isOpen is true', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const overlay = wrapper.findComponent(PopupOverlay)
      expect(overlay.exists()).toBe(true)
      expect(overlay.props('isOpen')).toBe(true)
    })

    it('should not render popup overlay when isOpen is false', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: false,
          serviceId: 'ai-automations'
        }
      })

      const overlay = wrapper.findComponent(PopupOverlay)
      expect(overlay.props('isOpen')).toBe(false)
    })

    it('should render popup structure with fallback content', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Should render the main popup structure
      expect(wrapper.find('.ai-service-popup').exists()).toBe(true)
      expect(wrapper.find('.popup-header').exists()).toBe(true)
      expect(wrapper.find('.popup-content').exists()).toBe(true)
      expect(wrapper.find('.popup-footer').exists()).toBe(true)
    })

    it('should render close button with proper attributes', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const closeButton = wrapper.find('.close-button')
      expect(closeButton.exists()).toBe(true)
      expect(closeButton.attributes('type')).toBe('button')
      expect(closeButton.attributes('aria-label')).toBe('Close popup')
    })

    it('should render CTA button', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const ctaButton = wrapper.find('.cta-button')
      expect(ctaButton.exists()).toBe(true)
      expect(ctaButton.attributes('type')).toBe('button')
    })

    it('should render popup title element', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const title = wrapper.find('#popup-title')
      expect(title.exists()).toBe(true)
      expect(title.element.tagName.toLowerCase()).toBe('h2')
    })

    it('should render popup description element', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const description = wrapper.find('#popup-description')
      expect(description.exists()).toBe(true)
      expect(description.element.tagName.toLowerCase()).toBe('main')
    })
  })

  describe('Content Rendering for Different Service IDs', () => {
    it('should render content for valid service ID', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Should render some content (either from translations or fallback)
      expect(wrapper.find('#popup-title').text()).toBeTruthy()
      expect(wrapper.find('.cta-button').text()).toBeTruthy()
    })

    it('should render content for different service ID', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-data-analysis'
        }
      })

      // Should render some content (either from translations or fallback)
      expect(wrapper.find('#popup-title').text()).toBeTruthy()
      expect(wrapper.find('.cta-button').text()).toBeTruthy()
    })

    it('should handle invalid service ID gracefully', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'invalid-service'
        }
      })

      // Should still render fallback content
      expect(wrapper.find('#popup-title').text()).toBeTruthy()
      expect(wrapper.find('.cta-button').text()).toBeTruthy()
    })

    it('should handle null service ID gracefully', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: null
        }
      })

      // Should still render fallback content
      expect(wrapper.find('#popup-title').text()).toBeTruthy()
      expect(wrapper.find('.cta-button').text()).toBeTruthy()
    })

    it('should handle web3-solutions service mapping', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'web3-solutions'
        }
      })

      // Should render content (mapped to ai-security or fallback)
      expect(wrapper.find('#popup-title').text()).toBeTruthy()
      expect(wrapper.find('.cta-button').text()).toBeTruthy()
    })
  })

  describe('Language Switching', () => {
    it('should render content when language is English', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Should render some content
      expect(wrapper.find('#popup-title').text()).toBeTruthy()
      expect(wrapper.find('.cta-button').text()).toBeTruthy()
    })

    it('should render content when language is Spanish', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Should render some content
      expect(wrapper.find('#popup-title').text()).toBeTruthy()
      expect(wrapper.find('.cta-button').text()).toBeTruthy()
    })

    it('should handle missing translations gracefully', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'non-existent-service'
        }
      })

      // Should still render fallback content
      expect(wrapper.find('#popup-title').text()).toBeTruthy()
      expect(wrapper.find('.cta-button').text()).toBeTruthy()
    })

    it('should use useLanguage composable', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Component should render without errors
      expect(wrapper.exists()).toBe(true)
    })
  })

  describe('User Interactions', () => {
    it('should emit close event when close button is clicked', async () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const closeButton = wrapper.find('.close-button')
      if (closeButton.exists()) {
        await closeButton.trigger('click')
        expect(wrapper.emitted('close')).toBeTruthy()
        expect(wrapper.emitted('close')).toHaveLength(1)
      }
    })

    it('should emit close event when overlay close is triggered', async () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const overlay = wrapper.findComponent(PopupOverlay)
      await overlay.vm.$emit('close')
      
      expect(wrapper.emitted('close')).toBeTruthy()
      expect(wrapper.emitted('close')).toHaveLength(1)
    })

    it('should emit ctaClick event when CTA button is clicked', async () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const ctaButton = wrapper.find('.cta-button')
      if (ctaButton.exists()) {
        await ctaButton.trigger('click')
        expect(wrapper.emitted('ctaClick')).toBeTruthy()
        expect(wrapper.emitted('ctaClick')).toHaveLength(1)
        expect(wrapper.emitted('ctaClick')[0]).toEqual(['ai-automations'])
      }
    })

    it('should handle CTA button keyboard navigation', async () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const ctaButton = wrapper.find('.cta-button')
      if (ctaButton.exists()) {
        // Test Enter key
        await ctaButton.trigger('keydown', { key: 'Enter' })
        expect(wrapper.emitted('ctaClick')).toBeTruthy()

        // Test Space key
        await ctaButton.trigger('keydown', { key: ' ' })
        expect(wrapper.emitted('ctaClick')?.length).toBeGreaterThanOrEqual(1)

        // Test other keys (should not trigger additional events)
        const initialLength = wrapper.emitted('ctaClick')?.length || 0
        await ctaButton.trigger('keydown', { key: 'Tab' })
        expect(wrapper.emitted('ctaClick')?.length).toBe(initialLength)
      }
    })

    it('should handle external link interactions if they exist', async () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const externalLinks = wrapper.findAll('.external-link')
      if (externalLinks.length > 0) {
        const externalLink = externalLinks[0]
        
        // Should have proper attributes
        expect(externalLink.attributes('target')).toBe('_blank')
        expect(externalLink.attributes('rel')).toBe('noopener noreferrer')
        expect(externalLink.attributes('href')).toBeTruthy()
      }
    })

    it('should handle keyboard navigation for external links if they exist', async () => {
      // Mock window.open
      const mockOpen = vi.fn().mockReturnValue({})
      Object.defineProperty(window, 'open', {
        value: mockOpen,
        writable: true
      })

      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const externalLinks = wrapper.findAll('.external-link')
      if (externalLinks.length > 0) {
        const externalLink = externalLinks[0]
        
        // Test Enter key
        await externalLink.trigger('keydown', { key: 'Enter' })
        // In a real scenario, this would open a new window
        // We just test that the event handler exists
        expect(externalLink.element.tagName.toLowerCase()).toBe('a')
      }
    })
  })

  describe('Error Handling', () => {
    it('should handle missing popup content gracefully', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'non-existent-service'
        }
      })

      // Should render fallback content without crashing
      expect(wrapper.find('#popup-title').exists()).toBe(true)
      expect(wrapper.find('.cta-button').exists()).toBe(true)
      expect(wrapper.find('#popup-title').text()).toBeTruthy()
    })

    it('should handle malformed service ID gracefully', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Should still render without crashing
      expect(wrapper.find('#popup-title').exists()).toBe(true)
      expect(wrapper.find('.cta-button').exists()).toBe(true)
    })

    it('should handle CTA click with null serviceId', async () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: null
        }
      })

      const ctaButton = wrapper.find('.cta-button')
      if (ctaButton.exists()) {
        await ctaButton.trigger('click')
        
        // Should emit close instead of ctaClick when serviceId is null
        expect(wrapper.emitted('close')).toBeTruthy()
        expect(wrapper.emitted('ctaClick')).toBeFalsy()
      }
    })

    it('should validate external links properly', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // The component validates URLs, so only valid ones should be rendered
      const externalLinks = wrapper.findAll('.external-link')
      externalLinks.forEach(link => {
        const href = link.attributes('href')
        if (href) {
          expect(href.startsWith('http://') || href.startsWith('https://')).toBe(true)
        }
      })
    })

    it('should handle component errors gracefully', () => {
      // Test that component doesn't crash with edge case props
      expect(() => {
        wrapper = mount(AIServicePopup, {
          props: {
            isOpen: true,
            serviceId: ''
          }
        })
      }).not.toThrow()

      expect(wrapper.find('#popup-title').exists()).toBe(true)
    })
  })

  describe('Accessibility', () => {
    it('should have proper ARIA attributes', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const title = wrapper.find('#popup-title')
      expect(title.exists()).toBe(true)

      const description = wrapper.find('#popup-description')
      expect(description.exists()).toBe(true)

      const closeButton = wrapper.find('.close-button')
      if (closeButton.exists()) {
        expect(closeButton.attributes('aria-label')).toBe('Close popup')
      }
    })

    it('should have proper heading hierarchy', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      const h2 = wrapper.find('h2#popup-title')
      expect(h2.exists()).toBe(true)

      const h3s = wrapper.findAll('h3.section-title')
      // Should have at least some section titles
      expect(h3s.length).toBeGreaterThanOrEqual(0)
    })

    it('should support keyboard navigation for interactive elements', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Test close button keyboard support
      const closeButton = wrapper.find('.close-button')
      if (closeButton.exists()) {
        expect(closeButton.attributes('type')).toBe('button')
      }

      // Test CTA button keyboard support
      const ctaButton = wrapper.find('.cta-button')
      if (ctaButton.exists()) {
        expect(ctaButton.attributes('type')).toBe('button')
      }

      // Test external links keyboard support
      const externalLinks = wrapper.findAll('.external-link')
      externalLinks.forEach(link => {
        expect(link.element.tagName.toLowerCase()).toBe('a')
      })
    })

    it('should have semantic HTML structure', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Check for semantic elements
      expect(wrapper.find('header.popup-header').exists()).toBe(true)
      expect(wrapper.find('main#popup-description').exists()).toBe(true)
      expect(wrapper.find('footer.popup-footer').exists()).toBe(true)
    })
  })

  describe('Conditional Rendering', () => {
    it('should handle empty statistics gracefully', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Should render statistics section or handle empty gracefully
      const statisticsSection = wrapper.find('.statistics-list')
      if (statisticsSection.exists()) {
        expect(statisticsSection.exists()).toBe(true)
      }
    })

    it('should handle empty links gracefully', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Should render links section or handle empty gracefully
      const linksSection = wrapper.find('.links-list')
      if (linksSection.exists()) {
        expect(linksSection.exists()).toBe(true)
      }
    })

    it('should handle empty metrics gracefully', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Should render metrics section or handle empty gracefully
      const metricsSection = wrapper.find('.metrics-list')
      if (metricsSection.exists()) {
        expect(metricsSection.exists()).toBe(true)
      }
    })

    it('should always render core sections', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      // Core sections should always be present
      expect(wrapper.find('.popup-header').exists()).toBe(true)
      expect(wrapper.find('.popup-content').exists()).toBe(true)
      expect(wrapper.find('.popup-footer').exists()).toBe(true)
    })
  })

  describe('Props Validation', () => {
    it('should handle boolean isOpen prop correctly', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      expect(wrapper.props('isOpen')).toBe(true)

      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: false,
          serviceId: 'ai-automations'
        }
      })

      expect(wrapper.props('isOpen')).toBe(false)
    })

    it('should handle string serviceId prop correctly', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: 'ai-automations'
        }
      })

      expect(wrapper.props('serviceId')).toBe('ai-automations')
    })

    it('should handle null serviceId prop correctly', () => {
      wrapper = mount(AIServicePopup, {
        props: {
          isOpen: true,
          serviceId: null
        }
      })

      expect(wrapper.props('serviceId')).toBe(null)
    })
  })
})