// Responsive design utilities and breakpoints

export const BREAKPOINTS = {
  xs: 320,   // Extra small devices (phones)
  sm: 640,   // Small devices (large phones)
  md: 768,   // Medium devices (tablets)
  lg: 1024,  // Large devices (desktops)
  xl: 1280,  // Extra large devices (large desktops)
  '2xl': 1536 // 2X large devices (larger desktops)
} as const

export type Breakpoint = keyof typeof BREAKPOINTS

// Media query helpers
export const mediaQueries = {
  xs: `(max-width: ${BREAKPOINTS.xs}px)`,
  sm: `(max-width: ${BREAKPOINTS.sm}px)`,
  md: `(max-width: ${BREAKPOINTS.md}px)`,
  lg: `(max-width: ${BREAKPOINTS.lg}px)`,
  xl: `(max-width: ${BREAKPOINTS.xl}px)`,
  '2xl': `(max-width: ${BREAKPOINTS['2xl']}px)`,
  
  // Min-width queries
  'sm-up': `(min-width: ${BREAKPOINTS.sm + 1}px)`,
  'md-up': `(min-width: ${BREAKPOINTS.md + 1}px)`,
  'lg-up': `(min-width: ${BREAKPOINTS.lg + 1}px)`,
  'xl-up': `(min-width: ${BREAKPOINTS.xl + 1}px)`,
  
  // Range queries
  'sm-md': `(min-width: ${BREAKPOINTS.sm + 1}px) and (max-width: ${BREAKPOINTS.md}px)`,
  'md-lg': `(min-width: ${BREAKPOINTS.md + 1}px) and (max-width: ${BREAKPOINTS.lg}px)`,
  'lg-xl': `(min-width: ${BREAKPOINTS.lg + 1}px) and (max-width: ${BREAKPOINTS.xl}px)`,
  
  // Touch device detection
  touch: '(hover: none) and (pointer: coarse)',
  'no-touch': '(hover: hover) and (pointer: fine)'
} as const

// Responsive spacing scale
export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
  '4xl': '6rem',   // 96px
  '5xl': '8rem'    // 128px
} as const

// Responsive font sizes
export const fontSize = {
  xs: '0.75rem',    // 12px
  sm: '0.875rem',   // 14px
  base: '1rem',     // 16px
  lg: '1.125rem',   // 18px
  xl: '1.25rem',    // 20px
  '2xl': '1.5rem',  // 24px
  '3xl': '1.875rem', // 30px
  '4xl': '2.25rem', // 36px
  '5xl': '3rem',    // 48px
  '6xl': '3.75rem', // 60px
  '7xl': '4.5rem',  // 72px
  '8xl': '6rem',    // 96px
  '9xl': '8rem'     // 128px
} as const

// Touch-friendly sizing
export const touchTargets = {
  minimum: '44px',    // iOS minimum touch target
  comfortable: '48px', // Comfortable touch target
  large: '56px'       // Large touch target
} as const

// Responsive utilities class
export class ResponsiveUtils {
  /**
   * Check if current viewport matches a breakpoint
   */
  static matchesBreakpoint(breakpoint: Breakpoint): boolean {
    if (typeof window === 'undefined') return false
    return window.innerWidth <= BREAKPOINTS[breakpoint]
  }

  /**
   * Get current breakpoint
   */
  static getCurrentBreakpoint(): Breakpoint {
    if (typeof window === 'undefined') return 'lg'
    
    const width = window.innerWidth
    
    if (width <= BREAKPOINTS.xs) return 'xs'
    if (width <= BREAKPOINTS.sm) return 'sm'
    if (width <= BREAKPOINTS.md) return 'md'
    if (width <= BREAKPOINTS.lg) return 'lg'
    if (width <= BREAKPOINTS.xl) return 'xl'
    return '2xl'
  }

  /**
   * Check if device is touch-enabled
   */
  static isTouchDevice(): boolean {
    if (typeof window === 'undefined') return false
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0
  }

  /**
   * Check if device is mobile
   */
  static isMobile(): boolean {
    return this.matchesBreakpoint('md')
  }

  /**
   * Check if device is tablet
   */
  static isTablet(): boolean {
    if (typeof window === 'undefined') return false
    const width = window.innerWidth
    return width > BREAKPOINTS.md && width <= BREAKPOINTS.lg
  }

  /**
   * Check if device is desktop
   */
  static isDesktop(): boolean {
    if (typeof window === 'undefined') return true
    return window.innerWidth > BREAKPOINTS.lg
  }

  /**
   * Get responsive value based on current breakpoint
   */
  static getResponsiveValue<T>(values: Partial<Record<Breakpoint, T>>, fallback: T): T {
    const currentBreakpoint = this.getCurrentBreakpoint()
    
    // Try current breakpoint first
    if (values[currentBreakpoint] !== undefined) {
      return values[currentBreakpoint]!
    }
    
    // Fallback to smaller breakpoints
    const breakpointOrder: Breakpoint[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl']
    const currentIndex = breakpointOrder.indexOf(currentBreakpoint)
    
    for (let i = currentIndex - 1; i >= 0; i--) {
      const bp = breakpointOrder[i]
      if (values[bp] !== undefined) {
        return values[bp]!
      }
    }
    
    return fallback
  }

  /**
   * Generate CSS media query
   */
  static mediaQuery(breakpoint: keyof typeof mediaQueries): string {
    return `@media ${mediaQueries[breakpoint]}`
  }

  /**
   * Debounce function for resize events
   */
  static debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout
    return (...args: Parameters<T>) => {
      clearTimeout(timeout)
      timeout = setTimeout(() => func(...args), wait)
    }
  }

  /**
   * Add resize listener with debouncing
   */
  static addResizeListener(callback: () => void, debounceMs = 150): () => void {
    if (typeof window === 'undefined') return () => {}
    
    const debouncedCallback = this.debounce(callback, debounceMs)
    window.addEventListener('resize', debouncedCallback)
    
    return () => {
      window.removeEventListener('resize', debouncedCallback)
    }
  }

  /**
   * Get optimal column count for grid layouts
   */
  static getOptimalColumns(
    containerWidth: number,
    minItemWidth: number,
    maxColumns: number = 4
  ): number {
    const possibleColumns = Math.floor(containerWidth / minItemWidth)
    return Math.min(possibleColumns, maxColumns)
  }

  /**
   * Calculate responsive padding/margin
   */
  static getResponsiveSpacing(
    base: number,
    mobile: number = base * 0.75,
    tablet: number = base * 0.875
  ): { mobile: string; tablet: string; desktop: string } {
    return {
      mobile: `${mobile}rem`,
      tablet: `${tablet}rem`,
      desktop: `${base}rem`
    }
  }

  /**
   * Generate responsive font size
   */
  static getResponsiveFontSize(
    base: number,
    mobile: number = base * 0.875,
    tablet: number = base * 0.9375
  ): { mobile: string; tablet: string; desktop: string } {
    return {
      mobile: `${mobile}rem`,
      tablet: `${tablet}rem`,
      desktop: `${base}rem`
    }
  }
}

// CSS custom properties for responsive design
export const cssVariables = {
  // Breakpoints
  '--breakpoint-xs': `${BREAKPOINTS.xs}px`,
  '--breakpoint-sm': `${BREAKPOINTS.sm}px`,
  '--breakpoint-md': `${BREAKPOINTS.md}px`,
  '--breakpoint-lg': `${BREAKPOINTS.lg}px`,
  '--breakpoint-xl': `${BREAKPOINTS.xl}px`,
  '--breakpoint-2xl': `${BREAKPOINTS['2xl']}px`,
  
  // Touch targets
  '--touch-target-min': touchTargets.minimum,
  '--touch-target-comfortable': touchTargets.comfortable,
  '--touch-target-large': touchTargets.large,
  
  // Responsive spacing
  '--spacing-xs': spacing.xs,
  '--spacing-sm': spacing.sm,
  '--spacing-md': spacing.md,
  '--spacing-lg': spacing.lg,
  '--spacing-xl': spacing.xl,
  '--spacing-2xl': spacing['2xl'],
  '--spacing-3xl': spacing['3xl'],
  '--spacing-4xl': spacing['4xl'],
  '--spacing-5xl': spacing['5xl']
} as const