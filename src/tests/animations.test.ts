import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { AnimationUtils, ANIMATION_DURATIONS, EASING_FUNCTIONS } from '@/utils/animations'

// Mock window and matchMedia
const mockMatchMedia = vi.fn()
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: mockMatchMedia
})

// Mock IntersectionObserver
const mockIntersectionObserver = vi.fn()
mockIntersectionObserver.mockReturnValue({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn()
})
window.IntersectionObserver = mockIntersectionObserver

// Mock Element.animate
const mockAnimate = vi.fn()
Element.prototype.animate = mockAnimate

describe('AnimationUtils', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockMatchMedia.mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    })
  })

  describe('createTransition', () => {
    it('should create a CSS transition string for single property', () => {
      const transition = AnimationUtils.createTransition('opacity', 'normal', 'smooth', 0)
      expect(transition).toBe('opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms')
    })

    it('should create a CSS transition string for multiple properties', () => {
      const transition = AnimationUtils.createTransition(['opacity', 'transform'], 'fast', 'bounce', 100)
      expect(transition).toBe('opacity 150ms cubic-bezier(0.68, -0.55, 0.265, 1.55) 100ms, transform 150ms cubic-bezier(0.68, -0.55, 0.265, 1.55) 100ms')
    })

    it('should use default values when not specified', () => {
      const transition = AnimationUtils.createTransition('opacity')
      expect(transition).toBe('opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms')
    })
  })

  describe('createAnimation', () => {
    it('should create a CSS animation string with all parameters', () => {
      const animation = AnimationUtils.createAnimation('fadeIn', 'slow', 'elastic', 200, 2, 'alternate', 'forwards')
      expect(animation).toBe('fadeIn 350ms cubic-bezier(0.175, 0.885, 0.32, 1.275) 200ms 2 alternate forwards')
    })

    it('should use default values when not specified', () => {
      const animation = AnimationUtils.createAnimation('fadeIn')
      expect(animation).toBe('fadeIn 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms 1 normal both')
    })

    it('should handle infinite iterations', () => {
      const animation = AnimationUtils.createAnimation('spin', 'normal', 'linear', 0, 'infinite')
      expect(animation).toBe('spin 250ms linear 0ms infinite normal both')
    })
  })

  describe('generateStaggeredDelays', () => {
    it('should generate correct staggered delays', () => {
      const delays = AnimationUtils.generateStaggeredDelays(4, 100)
      expect(delays).toEqual([0, 100, 200, 300])
    })

    it('should use default base delay', () => {
      const delays = AnimationUtils.generateStaggeredDelays(3)
      expect(delays).toEqual([0, 50, 100])
    })

    it('should handle zero count', () => {
      const delays = AnimationUtils.generateStaggeredDelays(0)
      expect(delays).toEqual([])
    })
  })

  describe('createSpringConfig', () => {
    it('should create spring configuration with default values', () => {
      const config = AnimationUtils.createSpringConfig()
      expect(config.tension).toBe(300)
      expect(config.friction).toBe(30)
      expect(config.mass).toBe(1)
      expect(config.easing).toContain('cubic-bezier')
    })

    it('should create spring configuration with custom values', () => {
      const config = AnimationUtils.createSpringConfig(400, 40, 2)
      expect(config.tension).toBe(400)
      expect(config.friction).toBe(40)
      expect(config.mass).toBe(2)
    })
  })

  describe('prefersReducedMotion', () => {
    it('should return false when matchMedia is not available', () => {
      const originalWindow = global.window
      // @ts-ignore
      delete global.window
      
      expect(AnimationUtils.prefersReducedMotion()).toBe(false)
      
      global.window = originalWindow
    })

    it('should return true when user prefers reduced motion', () => {
      mockMatchMedia.mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      })
      
      expect(AnimationUtils.prefersReducedMotion()).toBe(true)
      expect(mockMatchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)')
    })

    it('should return false when user does not prefer reduced motion', () => {
      mockMatchMedia.mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      })
      
      expect(AnimationUtils.prefersReducedMotion()).toBe(false)
    })
  })

  describe('getAnimationDuration', () => {
    it('should return instant duration when user prefers reduced motion', () => {
      mockMatchMedia.mockReturnValue({ matches: true })
      
      expect(AnimationUtils.getAnimationDuration('slow')).toBe(ANIMATION_DURATIONS.instant)
    })

    it('should return normal duration when user does not prefer reduced motion', () => {
      mockMatchMedia.mockReturnValue({ matches: false })
      
      expect(AnimationUtils.getAnimationDuration('slow')).toBe(ANIMATION_DURATIONS.slow)
    })
  })

  describe('createKeyframes', () => {
    it('should create CSS keyframes string', () => {
      const keyframes = AnimationUtils.createKeyframes('fadeIn', {
        '0%': { opacity: '0' },
        '100%': { opacity: '1' }
      })
      
      expect(keyframes).toContain('@keyframes fadeIn')
      expect(keyframes).toContain('0% { opacity: 0 }')
      expect(keyframes).toContain('100% { opacity: 1 }')
    })

    it('should handle multiple properties', () => {
      const keyframes = AnimationUtils.createKeyframes('slideIn', {
        '0%': { opacity: '0', transform: 'translateY(20px)' },
        '100%': { opacity: '1', transform: 'translateY(0)' }
      })
      
      expect(keyframes).toContain('opacity: 0; transform: translateY(20px)')
      expect(keyframes).toContain('opacity: 1; transform: translateY(0)')
    })
  })

  describe('animateElement', () => {
    it('should call element.animate with correct parameters', () => {
      const mockElement = document.createElement('div')
      const keyframes = [{ opacity: 0 }, { opacity: 1 }]
      const options = { duration: 300, easing: 'ease-in-out' }
      
      mockAnimate.mockReturnValue({
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      })
      
      AnimationUtils.animateElement(mockElement, keyframes, options)
      
      expect(mockAnimate).toHaveBeenCalledWith(keyframes, {
        duration: 250, // default duration
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)', // default easing
        fill: 'both', // default fill
        ...options
      })
    })

    it('should use default options when not provided', () => {
      const mockElement = document.createElement('div')
      const keyframes = [{ opacity: 0 }, { opacity: 1 }]
      
      mockAnimate.mockReturnValue({
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      })
      
      AnimationUtils.animateElement(mockElement, keyframes)
      
      expect(mockAnimate).toHaveBeenCalledWith(keyframes, {
        duration: 250,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'both'
      })
    })
  })

  describe('createScrollAnimationObserver', () => {
    it('should create IntersectionObserver with default options', () => {
      const callback = vi.fn()
      
      AnimationUtils.createScrollAnimationObserver(callback)
      
      expect(mockIntersectionObserver).toHaveBeenCalledWith(callback, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      })
    })

    it('should merge custom options with defaults', () => {
      const callback = vi.fn()
      const customOptions = { threshold: 0.5, root: document.body }
      
      AnimationUtils.createScrollAnimationObserver(callback, customOptions)
      
      expect(mockIntersectionObserver).toHaveBeenCalledWith(callback, {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px',
        root: document.body
      })
    })
  })
})

describe('ANIMATION_DURATIONS', () => {
  it('should have correct duration values', () => {
    expect(ANIMATION_DURATIONS.instant).toBe(0)
    expect(ANIMATION_DURATIONS.fast).toBe(150)
    expect(ANIMATION_DURATIONS.normal).toBe(250)
    expect(ANIMATION_DURATIONS.slow).toBe(350)
    expect(ANIMATION_DURATIONS.slower).toBe(500)
    expect(ANIMATION_DURATIONS.slowest).toBe(750)
  })
})

describe('EASING_FUNCTIONS', () => {
  it('should have correct easing function values', () => {
    expect(EASING_FUNCTIONS.linear).toBe('linear')
    expect(EASING_FUNCTIONS.ease).toBe('ease')
    expect(EASING_FUNCTIONS.smooth).toBe('cubic-bezier(0.4, 0, 0.2, 1)')
    expect(EASING_FUNCTIONS.bounce).toBe('cubic-bezier(0.68, -0.55, 0.265, 1.55)')
    expect(EASING_FUNCTIONS.elastic).toBe('cubic-bezier(0.175, 0.885, 0.32, 1.275)')
  })
})