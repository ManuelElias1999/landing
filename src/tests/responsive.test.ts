import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { ResponsiveUtils, BREAKPOINTS } from '@/utils/responsive'

// Mock window object
const mockWindow = {
  innerWidth: 1024,
  innerHeight: 768,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  ontouchstart: undefined,
  navigator: {
    maxTouchPoints: 0
  }
}

Object.defineProperty(global, 'window', {
  value: mockWindow,
  writable: true
})

describe('ResponsiveUtils', () => {
  beforeEach(() => {
    mockWindow.innerWidth = 1024
    mockWindow.innerHeight = 768
    mockWindow.ontouchstart = undefined
    mockWindow.navigator.maxTouchPoints = 0
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('matchesBreakpoint', () => {
    it('should correctly identify breakpoint matches', () => {
      mockWindow.innerWidth = 320
      expect(ResponsiveUtils.matchesBreakpoint('xs')).toBe(true)
      expect(ResponsiveUtils.matchesBreakpoint('sm')).toBe(true)
      expect(ResponsiveUtils.matchesBreakpoint('md')).toBe(true)

      mockWindow.innerWidth = 800
      expect(ResponsiveUtils.matchesBreakpoint('xs')).toBe(false)
      expect(ResponsiveUtils.matchesBreakpoint('sm')).toBe(false)
      expect(ResponsiveUtils.matchesBreakpoint('md')).toBe(false)
      expect(ResponsiveUtils.matchesBreakpoint('lg')).toBe(true)
    })

    it('should return false when window is undefined', () => {
      const originalWindow = global.window
      // @ts-ignore
      delete global.window
      
      expect(ResponsiveUtils.matchesBreakpoint('md')).toBe(false)
      
      global.window = originalWindow
    })
  })

  describe('getCurrentBreakpoint', () => {
    it('should return correct breakpoint for different widths', () => {
      mockWindow.innerWidth = 300
      expect(ResponsiveUtils.getCurrentBreakpoint()).toBe('xs')

      mockWindow.innerWidth = 600
      expect(ResponsiveUtils.getCurrentBreakpoint()).toBe('sm')

      mockWindow.innerWidth = 750
      expect(ResponsiveUtils.getCurrentBreakpoint()).toBe('md')

      mockWindow.innerWidth = 1000
      expect(ResponsiveUtils.getCurrentBreakpoint()).toBe('lg')

      mockWindow.innerWidth = 1300
      expect(ResponsiveUtils.getCurrentBreakpoint()).toBe('xl')

      mockWindow.innerWidth = 1600
      expect(ResponsiveUtils.getCurrentBreakpoint()).toBe('2xl')
    })

    it('should return lg as default when window is undefined', () => {
      const originalWindow = global.window
      // @ts-ignore
      delete global.window
      
      expect(ResponsiveUtils.getCurrentBreakpoint()).toBe('lg')
      
      global.window = originalWindow
    })
  })

  describe('isTouchDevice', () => {
    it('should detect touch devices by ontouchstart', () => {
      mockWindow.ontouchstart = null
      expect(ResponsiveUtils.isTouchDevice()).toBe(true)

      mockWindow.ontouchstart = undefined
      expect(ResponsiveUtils.isTouchDevice()).toBe(false)
    })

    it('should detect touch devices by maxTouchPoints', () => {
      mockWindow.navigator.maxTouchPoints = 1
      expect(ResponsiveUtils.isTouchDevice()).toBe(true)

      mockWindow.navigator.maxTouchPoints = 0
      expect(ResponsiveUtils.isTouchDevice()).toBe(false)
    })

    it('should return false when window is undefined', () => {
      const originalWindow = global.window
      // @ts-ignore
      delete global.window
      
      expect(ResponsiveUtils.isTouchDevice()).toBe(false)
      
      global.window = originalWindow
    })
  })

  describe('device type detection', () => {
    it('should correctly identify mobile devices', () => {
      mockWindow.innerWidth = 600
      expect(ResponsiveUtils.isMobile()).toBe(true)

      mockWindow.innerWidth = 800
      expect(ResponsiveUtils.isMobile()).toBe(false)
    })

    it('should correctly identify tablet devices', () => {
      mockWindow.innerWidth = 900
      expect(ResponsiveUtils.isTablet()).toBe(true)

      mockWindow.innerWidth = 600
      expect(ResponsiveUtils.isTablet()).toBe(false)

      mockWindow.innerWidth = 1200
      expect(ResponsiveUtils.isTablet()).toBe(false)
    })

    it('should correctly identify desktop devices', () => {
      mockWindow.innerWidth = 1200
      expect(ResponsiveUtils.isDesktop()).toBe(true)

      mockWindow.innerWidth = 800
      expect(ResponsiveUtils.isDesktop()).toBe(false)
    })

    it('should return true for desktop when window is undefined', () => {
      const originalWindow = global.window
      // @ts-ignore
      delete global.window
      
      expect(ResponsiveUtils.isDesktop()).toBe(true)
      
      global.window = originalWindow
    })
  })

  describe('getResponsiveValue', () => {
    it('should return value for current breakpoint', () => {
      mockWindow.innerWidth = 600 // sm breakpoint
      
      const values = {
        xs: 'extra-small',
        sm: 'small',
        md: 'medium',
        lg: 'large'
      }
      
      expect(ResponsiveUtils.getResponsiveValue(values, 'fallback')).toBe('small')
    })

    it('should fallback to smaller breakpoints', () => {
      mockWindow.innerWidth = 750 // md breakpoint
      
      const values = {
        xs: 'extra-small',
        sm: 'small'
        // md not defined
      }
      
      expect(ResponsiveUtils.getResponsiveValue(values, 'fallback')).toBe('small')
    })

    it('should return fallback when no values match', () => {
      mockWindow.innerWidth = 1200 // xl breakpoint
      
      const values = {
        xs: 'extra-small'
      }
      
      expect(ResponsiveUtils.getResponsiveValue(values, 'fallback')).toBe('fallback')
    })
  })

  describe('getOptimalColumns', () => {
    it('should calculate optimal columns based on container width', () => {
      expect(ResponsiveUtils.getOptimalColumns(1200, 300, 4)).toBe(4)
      expect(ResponsiveUtils.getOptimalColumns(900, 300, 4)).toBe(3)
      expect(ResponsiveUtils.getOptimalColumns(500, 300, 4)).toBe(1)
    })

    it('should respect maximum columns limit', () => {
      expect(ResponsiveUtils.getOptimalColumns(2000, 200, 3)).toBe(3)
    })
  })

  describe('getResponsiveSpacing', () => {
    it('should generate responsive spacing values', () => {
      const spacing = ResponsiveUtils.getResponsiveSpacing(2, 1.5, 1.75)
      
      expect(spacing).toEqual({
        mobile: '1.5rem',
        tablet: '1.75rem',
        desktop: '2rem'
      })
    })

    it('should use calculated defaults when not provided', () => {
      const spacing = ResponsiveUtils.getResponsiveSpacing(2)
      
      expect(spacing).toEqual({
        mobile: '1.5rem',    // 2 * 0.75
        tablet: '1.75rem',   // 2 * 0.875
        desktop: '2rem'
      })
    })
  })

  describe('getResponsiveFontSize', () => {
    it('should generate responsive font size values', () => {
      const fontSize = ResponsiveUtils.getResponsiveFontSize(1.5, 1.25, 1.375)
      
      expect(fontSize).toEqual({
        mobile: '1.25rem',
        tablet: '1.375rem',
        desktop: '1.5rem'
      })
    })

    it('should use calculated defaults when not provided', () => {
      const fontSize = ResponsiveUtils.getResponsiveFontSize(1.5)
      
      expect(fontSize).toEqual({
        mobile: '1.3125rem',  // 1.5 * 0.875
        tablet: '1.40625rem', // 1.5 * 0.9375
        desktop: '1.5rem'
      })
    })
  })

  describe('addResizeListener', () => {
    it('should add and remove resize event listener', () => {
      const callback = vi.fn()
      const removeListener = ResponsiveUtils.addResizeListener(callback, 100)
      
      expect(mockWindow.addEventListener).toHaveBeenCalledWith('resize', expect.any(Function))
      
      removeListener()
      expect(mockWindow.removeEventListener).toHaveBeenCalledWith('resize', expect.any(Function))
    })

    it('should return noop function when window is undefined', () => {
      const originalWindow = global.window
      // @ts-ignore
      delete global.window
      
      const callback = vi.fn()
      const removeListener = ResponsiveUtils.addResizeListener(callback)
      
      expect(typeof removeListener).toBe('function')
      removeListener() // Should not throw
      
      global.window = originalWindow
    })
  })

  describe('debounce', () => {
    it('should debounce function calls', (done) => {
      const mockFn = vi.fn()
      const debouncedFn = ResponsiveUtils.debounce(mockFn, 50)
      
      debouncedFn('arg1')
      debouncedFn('arg2')
      debouncedFn('arg3')
      
      expect(mockFn).not.toHaveBeenCalled()
      
      setTimeout(() => {
        expect(mockFn).toHaveBeenCalledTimes(1)
        expect(mockFn).toHaveBeenCalledWith('arg3')
        done()
      }, 60)
    })
  })
})

describe('BREAKPOINTS', () => {
  it('should have correct breakpoint values', () => {
    expect(BREAKPOINTS.xs).toBe(320)
    expect(BREAKPOINTS.sm).toBe(640)
    expect(BREAKPOINTS.md).toBe(768)
    expect(BREAKPOINTS.lg).toBe(1024)
    expect(BREAKPOINTS.xl).toBe(1280)
    expect(BREAKPOINTS['2xl']).toBe(1536)
  })
})