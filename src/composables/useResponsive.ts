import { ref, computed, onMounted, onUnmounted } from 'vue'
import { ResponsiveUtils, type Breakpoint } from '@/utils/responsive'

export function useResponsive() {
  const currentBreakpoint = ref<Breakpoint>('lg')
  const windowWidth = ref(0)
  const windowHeight = ref(0)

  // Reactive breakpoint checks
  const isXs = computed(() => currentBreakpoint.value === 'xs')
  const isSm = computed(() => currentBreakpoint.value === 'sm')
  const isMd = computed(() => currentBreakpoint.value === 'md')
  const isLg = computed(() => currentBreakpoint.value === 'lg')
  const isXl = computed(() => currentBreakpoint.value === 'xl')
  const is2Xl = computed(() => currentBreakpoint.value === '2xl')

  // Device type checks
  const isMobile = computed(() => ResponsiveUtils.isMobile())
  const isTablet = computed(() => ResponsiveUtils.isTablet())
  const isDesktop = computed(() => ResponsiveUtils.isDesktop())
  const isTouchDevice = computed(() => ResponsiveUtils.isTouchDevice())

  // Responsive value getter
  const getResponsiveValue = <T>(values: Partial<Record<Breakpoint, T>>, fallback: T): T => {
    return ResponsiveUtils.getResponsiveValue(values, fallback)
  }

  // Update dimensions and breakpoint
  const updateDimensions = () => {
    if (typeof window !== 'undefined') {
      windowWidth.value = window.innerWidth
      windowHeight.value = window.innerHeight
      currentBreakpoint.value = ResponsiveUtils.getCurrentBreakpoint()
    }
  }

  // Cleanup function
  let removeResizeListener: (() => void) | null = null

  onMounted(() => {
    updateDimensions()
    removeResizeListener = ResponsiveUtils.addResizeListener(updateDimensions)
  })

  onUnmounted(() => {
    if (removeResizeListener) {
      removeResizeListener()
    }
  })

  return {
    // Current state
    currentBreakpoint: computed(() => currentBreakpoint.value),
    windowWidth: computed(() => windowWidth.value),
    windowHeight: computed(() => windowHeight.value),

    // Breakpoint checks
    isXs,
    isSm,
    isMd,
    isLg,
    isXl,
    is2Xl,

    // Device type checks
    isMobile,
    isTablet,
    isDesktop,
    isTouchDevice,

    // Utilities
    getResponsiveValue,
    updateDimensions
  }
}

// Composable for responsive grid layouts
export function useResponsiveGrid(minItemWidth: number = 280, maxColumns: number = 4) {
  const { windowWidth } = useResponsive()

  const columns = computed(() => {
    return ResponsiveUtils.getOptimalColumns(windowWidth.value, minItemWidth, maxColumns)
  })

  const gridTemplateColumns = computed(() => {
    return `repeat(${columns.value}, 1fr)`
  })

  return {
    columns,
    gridTemplateColumns
  }
}

// Composable for responsive spacing
export function useResponsiveSpacing() {
  const { isMobile, isTablet } = useResponsive()

  const getSpacing = (base: number, mobile?: number, tablet?: number) => {
    const spacing = ResponsiveUtils.getResponsiveSpacing(base, mobile, tablet)
    
    if (isMobile.value) return spacing.mobile
    if (isTablet.value) return spacing.tablet
    return spacing.desktop
  }

  const getFontSize = (base: number, mobile?: number, tablet?: number) => {
    const fontSize = ResponsiveUtils.getResponsiveFontSize(base, mobile, tablet)
    
    if (isMobile.value) return fontSize.mobile
    if (isTablet.value) return fontSize.tablet
    return fontSize.desktop
  }

  return {
    getSpacing,
    getFontSize
  }
}

// Composable for touch interactions
export function useTouchInteractions() {
  const { isTouchDevice } = useResponsive()

  const touchStartTime = ref(0)
  const touchStartPosition = ref({ x: 0, y: 0 })

  const handleTouchStart = (event: TouchEvent) => {
    touchStartTime.value = Date.now()
    const touch = event.touches[0]
    touchStartPosition.value = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event: TouchEvent, callback?: () => void) => {
    const touchEndTime = Date.now()
    const touchDuration = touchEndTime - touchStartTime.value
    
    // Consider it a tap if duration is less than 200ms
    if (touchDuration < 200 && callback) {
      callback()
    }
  }

  const isSwipe = (event: TouchEvent, minDistance: number = 50): {
    isSwipe: boolean
    direction: 'left' | 'right' | 'up' | 'down' | null
  } => {
    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStartPosition.value.x
    const deltaY = touch.clientY - touchStartPosition.value.y
    
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    
    if (distance < minDistance) {
      return { isSwipe: false, direction: null }
    }

    // Determine primary direction
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      return {
        isSwipe: true,
        direction: deltaX > 0 ? 'right' : 'left'
      }
    } else {
      return {
        isSwipe: true,
        direction: deltaY > 0 ? 'down' : 'up'
      }
    }
  }

  return {
    isTouchDevice,
    handleTouchStart,
    handleTouchEnd,
    isSwipe
  }
}