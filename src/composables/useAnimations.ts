import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { AnimationUtils, type AnimationPreset, type EasingFunction, type AnimationDuration } from '@/utils/animations'

export function useAnimations() {
  const isAnimating = ref(false)
  const animationQueue = ref<Array<() => Promise<void>>>([])

  // Check if user prefers reduced motion
  const prefersReducedMotion = ref(AnimationUtils.prefersReducedMotion())

  // Animate element with Web Animations API
  const animateElement = async (
    element: Element | null,
    keyframes: Keyframe[],
    options: KeyframeAnimationOptions = {}
  ): Promise<Animation | null> => {
    if (!element || prefersReducedMotion.value) return null

    const animation = AnimationUtils.animateElement(element, keyframes, options)
    
    return new Promise((resolve) => {
      animation.addEventListener('finish', () => resolve(animation))
      animation.addEventListener('cancel', () => resolve(animation))
    })
  }

  // Animate with CSS classes
  const animateWithClass = async (
    element: Element | null,
    animationClass: string,
    duration: number = 250
  ): Promise<void> => {
    if (!element || prefersReducedMotion.value) return

    return new Promise((resolve) => {
      const handleAnimationEnd = () => {
        element.classList.remove(animationClass)
        element.removeEventListener('animationend', handleAnimationEnd)
        resolve()
      }

      element.addEventListener('animationend', handleAnimationEnd)
      element.classList.add(animationClass)

      // Fallback timeout
      setTimeout(() => {
        element.classList.remove(animationClass)
        element.removeEventListener('animationend', handleAnimationEnd)
        resolve()
      }, duration + 100)
    })
  }

  // Staggered animations
  const animateStaggered = async (
    elements: Element[],
    animationFn: (element: Element, index: number) => Promise<void>,
    staggerDelay: number = 50
  ): Promise<void> => {
    if (prefersReducedMotion.value) return

    const promises = elements.map((element, index) => {
      return new Promise<void>((resolve) => {
        setTimeout(async () => {
          await animationFn(element, index)
          resolve()
        }, index * staggerDelay)
      })
    })

    await Promise.all(promises)
  }

  // Fade in animation
  const fadeIn = async (
    element: Element | null,
    duration: AnimationDuration = 'normal'
  ): Promise<Animation | null> => {
    if (!element) return null

    return animateElement(element, [
      { opacity: 0 },
      { opacity: 1 }
    ], {
      duration: AnimationUtils.getAnimationDuration(duration),
      easing: 'ease-out',
      fill: 'both'
    })
  }

  // Fade out animation
  const fadeOut = async (
    element: Element | null,
    duration: AnimationDuration = 'normal'
  ): Promise<Animation | null> => {
    if (!element) return null

    return animateElement(element, [
      { opacity: 1 },
      { opacity: 0 }
    ], {
      duration: AnimationUtils.getAnimationDuration(duration),
      easing: 'ease-in',
      fill: 'both'
    })
  }

  // Slide in from bottom
  const slideInUp = async (
    element: Element | null,
    duration: AnimationDuration = 'normal'
  ): Promise<Animation | null> => {
    if (!element) return null

    return animateElement(element, [
      { transform: 'translateY(20px)', opacity: 0 },
      { transform: 'translateY(0)', opacity: 1 }
    ], {
      duration: AnimationUtils.getAnimationDuration(duration),
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      fill: 'both'
    })
  }

  // Scale in animation
  const scaleIn = async (
    element: Element | null,
    duration: AnimationDuration = 'normal'
  ): Promise<Animation | null> => {
    if (!element) return null

    return animateElement(element, [
      { transform: 'scale(0.9)', opacity: 0 },
      { transform: 'scale(1)', opacity: 1 }
    ], {
      duration: AnimationUtils.getAnimationDuration(duration),
      easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      fill: 'both'
    })
  }

  // Bounce animation
  const bounce = async (
    element: Element | null,
    duration: AnimationDuration = 'normal'
  ): Promise<Animation | null> => {
    if (!element) return null

    return animateElement(element, [
      { transform: 'translateY(0)' },
      { transform: 'translateY(-8px)' },
      { transform: 'translateY(0)' },
      { transform: 'translateY(-4px)' },
      { transform: 'translateY(0)' }
    ], {
      duration: AnimationUtils.getAnimationDuration(duration),
      easing: 'ease-out',
      fill: 'both'
    })
  }

  // Shake animation for errors
  const shake = async (
    element: Element | null,
    duration: AnimationDuration = 'fast'
  ): Promise<Animation | null> => {
    if (!element) return null

    return animateElement(element, [
      { transform: 'translateX(0)' },
      { transform: 'translateX(-4px)' },
      { transform: 'translateX(4px)' },
      { transform: 'translateX(-4px)' },
      { transform: 'translateX(4px)' },
      { transform: 'translateX(0)' }
    ], {
      duration: AnimationUtils.getAnimationDuration(duration),
      easing: 'ease-in-out',
      fill: 'both'
    })
  }

  // Pulse animation
  const pulse = async (
    element: Element | null,
    duration: AnimationDuration = 'normal'
  ): Promise<Animation | null> => {
    if (!element) return null

    return animateElement(element, [
      { transform: 'scale(1)' },
      { transform: 'scale(1.05)' },
      { transform: 'scale(1)' }
    ], {
      duration: AnimationUtils.getAnimationDuration(duration),
      easing: 'ease-in-out',
      fill: 'both'
    })
  }

  // Progress bar animation
  const animateProgress = async (
    element: Element | null,
    fromWidth: number,
    toWidth: number,
    duration: AnimationDuration = 'slow'
  ): Promise<Animation | null> => {
    if (!element) return null

    return animateElement(element, [
      { width: `${fromWidth}%` },
      { width: `${toWidth}%` }
    ], {
      duration: AnimationUtils.getAnimationDuration(duration),
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      fill: 'both'
    })
  }

  // Queue animations
  const queueAnimation = (animationFn: () => Promise<void>) => {
    animationQueue.value.push(animationFn)
    if (!isAnimating.value) {
      processAnimationQueue()
    }
  }

  const processAnimationQueue = async () => {
    if (animationQueue.value.length === 0) return

    isAnimating.value = true
    
    while (animationQueue.value.length > 0) {
      const animation = animationQueue.value.shift()
      if (animation) {
        await animation()
      }
    }
    
    isAnimating.value = false
  }

  // Clear animation queue
  const clearAnimationQueue = () => {
    animationQueue.value = []
    isAnimating.value = false
  }

  return {
    // State
    isAnimating,
    prefersReducedMotion,

    // Basic animations
    animateElement,
    animateWithClass,
    animateStaggered,

    // Specific animations
    fadeIn,
    fadeOut,
    slideInUp,
    scaleIn,
    bounce,
    shake,
    pulse,
    animateProgress,

    // Queue management
    queueAnimation,
    processAnimationQueue,
    clearAnimationQueue
  }
}

// Composable for scroll-triggered animations
export function useScrollAnimations() {
  const observer = ref<IntersectionObserver | null>(null)
  const animatedElements = ref(new Set<Element>())

  const observeElement = (
    element: Element,
    animationFn: (element: Element) => void,
    options: IntersectionObserverInit = {}
  ) => {
    if (!observer.value) {
      observer.value = AnimationUtils.createScrollAnimationObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !animatedElements.value.has(entry.target)) {
              animatedElements.value.add(entry.target)
              animationFn(entry.target)
            }
          })
        },
        options
      )
    }

    observer.value.observe(element)
  }

  const unobserveElement = (element: Element) => {
    if (observer.value) {
      observer.value.unobserve(element)
    }
    animatedElements.value.delete(element)
  }

  const cleanup = () => {
    if (observer.value) {
      observer.value.disconnect()
      observer.value = null
    }
    animatedElements.value.clear()
  }

  onUnmounted(() => {
    cleanup()
  })

  return {
    observeElement,
    unobserveElement,
    cleanup
  }
}

// Composable for step transitions
export function useStepTransitions() {
  const { slideInUp, fadeOut, scaleIn } = useAnimations()
  const isTransitioning = ref(false)

  const transitionToNextStep = async (
    currentStepElement: Element | null,
    nextStepElement: Element | null
  ): Promise<void> => {
    if (isTransitioning.value) return

    isTransitioning.value = true

    try {
      // Fade out current step
      if (currentStepElement) {
        await fadeOut(currentStepElement, 'fast')
      }

      // Wait a moment
      await new Promise(resolve => setTimeout(resolve, 50))

      // Slide in next step
      if (nextStepElement) {
        await slideInUp(nextStepElement, 'normal')
      }
    } finally {
      isTransitioning.value = false
    }
  }

  const transitionToPreviousStep = async (
    currentStepElement: Element | null,
    previousStepElement: Element | null
  ): Promise<void> => {
    if (isTransitioning.value) return

    isTransitioning.value = true

    try {
      // Scale out current step
      if (currentStepElement) {
        await fadeOut(currentStepElement, 'fast')
      }

      // Wait a moment
      await new Promise(resolve => setTimeout(resolve, 50))

      // Scale in previous step
      if (previousStepElement) {
        await scaleIn(previousStepElement, 'normal')
      }
    } finally {
      isTransitioning.value = false
    }
  }

  return {
    isTransitioning,
    transitionToNextStep,
    transitionToPreviousStep
  }
}