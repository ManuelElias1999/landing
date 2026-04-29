// Animation utilities and configurations

export const ANIMATION_DURATIONS = {
  instant: 0,
  fast: 150,
  normal: 250,
  slow: 350,
  slower: 500,
  slowest: 750
} as const

export const EASING_FUNCTIONS = {
  // Standard easing
  linear: 'linear',
  ease: 'ease',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  
  // Custom cubic-bezier curves
  smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
  snappy: 'cubic-bezier(0.4, 0, 0.6, 1)',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  
  // Material Design easing
  standard: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
  decelerate: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
  accelerate: 'cubic-bezier(0.4, 0.0, 1, 1)',
  sharp: 'cubic-bezier(0.4, 0.0, 0.6, 1)'
} as const

export const ANIMATION_PRESETS = {
  // Fade animations
  fadeIn: {
    from: { opacity: 0 },
    to: { opacity: 1 },
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING_FUNCTIONS.smooth
  },
  fadeOut: {
    from: { opacity: 1 },
    to: { opacity: 0 },
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING_FUNCTIONS.smooth
  },
  
  // Slide animations
  slideInUp: {
    from: { transform: 'translateY(20px)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING_FUNCTIONS.smooth
  },
  slideInDown: {
    from: { transform: 'translateY(-20px)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING_FUNCTIONS.smooth
  },
  slideInLeft: {
    from: { transform: 'translateX(-20px)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING_FUNCTIONS.smooth
  },
  slideInRight: {
    from: { transform: 'translateX(20px)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING_FUNCTIONS.smooth
  },
  
  // Scale animations
  scaleIn: {
    from: { transform: 'scale(0.9)', opacity: 0 },
    to: { transform: 'scale(1)', opacity: 1 },
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING_FUNCTIONS.bounce
  },
  scaleOut: {
    from: { transform: 'scale(1)', opacity: 1 },
    to: { transform: 'scale(0.9)', opacity: 0 },
    duration: ANIMATION_DURATIONS.normal,
    easing: EASING_FUNCTIONS.smooth
  },
  
  // Bounce animations
  bounceIn: {
    from: { transform: 'scale(0.3)', opacity: 0 },
    to: { transform: 'scale(1)', opacity: 1 },
    duration: ANIMATION_DURATIONS.slow,
    easing: EASING_FUNCTIONS.bounce
  },
  
  // Rotation animations
  rotateIn: {
    from: { transform: 'rotate(-180deg) scale(0.9)', opacity: 0 },
    to: { transform: 'rotate(0deg) scale(1)', opacity: 1 },
    duration: ANIMATION_DURATIONS.slow,
    easing: EASING_FUNCTIONS.elastic
  }
} as const

export type AnimationPreset = keyof typeof ANIMATION_PRESETS
export type EasingFunction = keyof typeof EASING_FUNCTIONS
export type AnimationDuration = keyof typeof ANIMATION_DURATIONS

// Animation utility class
export class AnimationUtils {
  /**
   * Create a CSS transition string
   */
  static createTransition(
    property: string | string[],
    duration: AnimationDuration = 'normal',
    easing: EasingFunction = 'smooth',
    delay: number = 0
  ): string {
    const properties = Array.isArray(property) ? property : [property]
    const durationMs = ANIMATION_DURATIONS[duration]
    const easingFunction = EASING_FUNCTIONS[easing]
    
    return properties
      .map(prop => `${prop} ${durationMs}ms ${easingFunction} ${delay}ms`)
      .join(', ')
  }

  /**
   * Create a CSS animation string
   */
  static createAnimation(
    name: string,
    duration: AnimationDuration = 'normal',
    easing: EasingFunction = 'smooth',
    delay: number = 0,
    iterations: number | 'infinite' = 1,
    direction: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse' = 'normal',
    fillMode: 'none' | 'forwards' | 'backwards' | 'both' = 'both'
  ): string {
    const durationMs = ANIMATION_DURATIONS[duration]
    const easingFunction = EASING_FUNCTIONS[easing]
    
    return `${name} ${durationMs}ms ${easingFunction} ${delay}ms ${iterations} ${direction} ${fillMode}`
  }

  /**
   * Generate staggered animation delays
   */
  static generateStaggeredDelays(count: number, baseDelay: number = 50): number[] {
    return Array.from({ length: count }, (_, index) => index * baseDelay)
  }

  /**
   * Create a spring animation configuration
   */
  static createSpringConfig(
    tension: number = 300,
    friction: number = 30,
    mass: number = 1
  ) {
    return {
      tension,
      friction,
      mass,
      // Convert to CSS cubic-bezier approximation
      easing: this.springToCubicBezier(tension, friction, mass)
    }
  }

  /**
   * Convert spring parameters to cubic-bezier approximation
   */
  private static springToCubicBezier(tension: number, friction: number, mass: number): string {
    // Simplified conversion - in a real implementation you'd use more complex math
    const x1 = Math.min(0.9, tension / 400)
    const y1 = Math.min(0.9, friction / 40)
    const x2 = Math.max(0.1, 1 - mass / 2)
    const y2 = 1
    
    return `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`
  }

  /**
   * Check if user prefers reduced motion
   */
  static prefersReducedMotion(): boolean {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  /**
   * Get animation duration respecting user preferences
   */
  static getAnimationDuration(duration: AnimationDuration): number {
    if (this.prefersReducedMotion()) {
      return ANIMATION_DURATIONS.instant
    }
    return ANIMATION_DURATIONS[duration]
  }

  /**
   * Create a CSS keyframe animation
   */
  static createKeyframes(name: string, keyframes: Record<string, Record<string, string | number>>): string {
    const keyframeRules = Object.entries(keyframes)
      .map(([percentage, styles]) => {
        const styleRules = Object.entries(styles)
          .map(([property, value]) => `${property}: ${value}`)
          .join('; ')
        return `${percentage} { ${styleRules} }`
      })
      .join('\n  ')
    
    return `@keyframes ${name} {\n  ${keyframeRules}\n}`
  }

  /**
   * Animate element with Web Animations API
   */
  static animateElement(
    element: Element,
    keyframes: Keyframe[],
    options: KeyframeAnimationOptions = {}
  ): Animation {
    const defaultOptions: KeyframeAnimationOptions = {
      duration: ANIMATION_DURATIONS.normal,
      easing: EASING_FUNCTIONS.smooth,
      fill: 'both'
    }
    
    return element.animate(keyframes, { ...defaultOptions, ...options })
  }

  /**
   * Create intersection observer for scroll animations
   */
  static createScrollAnimationObserver(
    callback: (entries: IntersectionObserverEntry[]) => void,
    options: IntersectionObserverInit = {}
  ): IntersectionObserver {
    const defaultOptions: IntersectionObserverInit = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
    
    return new IntersectionObserver(callback, { ...defaultOptions, ...options })
  }
}

// Predefined CSS animations as strings
export const CSS_ANIMATIONS = {
  // Pulse animation
  pulse: AnimationUtils.createKeyframes('pulse', {
    '0%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.05)' },
    '100%': { transform: 'scale(1)' }
  }),
  
  // Shake animation
  shake: AnimationUtils.createKeyframes('shake', {
    '0%, 100%': { transform: 'translateX(0)' },
    '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-2px)' },
    '20%, 40%, 60%, 80%': { transform: 'translateX(2px)' }
  }),
  
  // Bounce animation
  bounce: AnimationUtils.createKeyframes('bounce', {
    '0%, 20%, 53%, 80%, 100%': { transform: 'translateY(0)' },
    '40%, 43%': { transform: 'translateY(-8px)' },
    '70%': { transform: 'translateY(-4px)' },
    '90%': { transform: 'translateY(-2px)' }
  }),
  
  // Spin animation
  spin: AnimationUtils.createKeyframes('spin', {
    '0%': { transform: 'rotate(0deg)' },
    '100%': { transform: 'rotate(360deg)' }
  }),
  
  // Progress fill animation
  progressFill: AnimationUtils.createKeyframes('progressFill', {
    '0%': { width: '0%' },
    '100%': { width: 'var(--progress-width, 100%)' }
  }),
  
  // Slide up animation
  slideUp: AnimationUtils.createKeyframes('slideUp', {
    '0%': { transform: 'translateY(20px)', opacity: '0' },
    '100%': { transform: 'translateY(0)', opacity: '1' }
  }),
  
  // Fade in scale animation
  fadeInScale: AnimationUtils.createKeyframes('fadeInScale', {
    '0%': { transform: 'scale(0.9)', opacity: '0' },
    '100%': { transform: 'scale(1)', opacity: '1' }
  }),
  
  // Success checkmark animation
  checkmark: AnimationUtils.createKeyframes('checkmark', {
    '0%': { strokeDashoffset: '100' },
    '100%': { strokeDashoffset: '0' }
  })
}

// Animation classes for CSS
export const ANIMATION_CLASSES = {
  // Base animation class
  animated: 'animated',
  
  // Duration classes
  'duration-fast': 'duration-fast',
  'duration-normal': 'duration-normal',
  'duration-slow': 'duration-slow',
  
  // Easing classes
  'ease-smooth': 'ease-smooth',
  'ease-bounce': 'ease-bounce',
  'ease-elastic': 'ease-elastic',
  
  // Animation type classes
  'fade-in': 'fade-in',
  'fade-out': 'fade-out',
  'slide-in-up': 'slide-in-up',
  'slide-in-down': 'slide-in-down',
  'slide-in-left': 'slide-in-left',
  'slide-in-right': 'slide-in-right',
  'scale-in': 'scale-in',
  'scale-out': 'scale-out',
  'bounce-in': 'bounce-in',
  'rotate-in': 'rotate-in',
  
  // State classes
  'animate-on-scroll': 'animate-on-scroll',
  'animate-on-hover': 'animate-on-hover',
  'animate-on-focus': 'animate-on-focus'
} as const