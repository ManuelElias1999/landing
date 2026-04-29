<template>
  <Teleport to="body">
    <Transition name="popup-overlay" appear>
      <div
        v-if="isOpen"
        class="popup-overlay"
        @click="handleOverlayClick"
        @keydown="handleKeydown"
        tabindex="-1"
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        aria-describedby="popup-description"
        aria-live="polite"
        :aria-label="`Modal dialog - ${props.ariaLabel || 'Information popup'}`"
      >
        <div class="popup-content" @click.stop>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, watch, nextTick } from 'vue'

interface PopupOverlayProps {
  isOpen: boolean
  closeOnOverlayClick?: boolean
  closeOnEscape?: boolean
  ariaLabel?: string
}

interface PopupOverlayEmits {
  (e: 'close'): void
}

const props = withDefaults(defineProps<PopupOverlayProps>(), {
  closeOnOverlayClick: true,
  closeOnEscape: true,
  ariaLabel: 'Information popup'
})

const emit = defineEmits<PopupOverlayEmits>()

let previousActiveElement: HTMLElement | null = null

const handleOverlayClick = () => {
  if (props.closeOnOverlayClick) {
    emit('close')
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.closeOnEscape) {
    emit('close')
  }
}

const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.closeOnEscape && props.isOpen) {
    emit('close')
  }
}

// Enhanced focus management with better accessibility
const trapFocus = (event: KeyboardEvent) => {
  if (!props.isOpen || event.key !== 'Tab') return

  const overlay = document.querySelector('.popup-overlay') as HTMLElement
  if (!overlay) return

  // Enhanced selector for better accessibility support
  const focusableElements = overlay.querySelectorAll(
    'button:not([disabled]):not([aria-hidden="true"]), [href]:not([disabled]):not([aria-hidden="true"]), input:not([disabled]):not([aria-hidden="true"]), select:not([disabled]):not([aria-hidden="true"]), textarea:not([disabled]):not([aria-hidden="true"]), [tabindex]:not([tabindex="-1"]):not([disabled]):not([aria-hidden="true"]), [contenteditable="true"]:not([aria-hidden="true"]), summary:not([disabled]):not([aria-hidden="true"])'
  ) as NodeListOf<HTMLElement>

  // Filter out elements that are not visible or have display: none
  const visibleFocusableElements = Array.from(focusableElements).filter(element => {
    const style = window.getComputedStyle(element)
    return style.display !== 'none' && 
           style.visibility !== 'hidden' && 
           element.offsetParent !== null &&
           !element.hasAttribute('inert')
  })

  if (visibleFocusableElements.length === 0) {
    // If no focusable elements, keep focus on overlay
    event.preventDefault()
    overlay.focus()
    return
  }

  const firstElement = visibleFocusableElements[0]
  const lastElement = visibleFocusableElements[visibleFocusableElements.length - 1]

  if (event.shiftKey) {
    if (document.activeElement === firstElement) {
      event.preventDefault()
      lastElement?.focus()
      
      // Announce focus change for screen readers
      if (import.meta.env.DEV) {
        console.log('Focus trapped: moved to last element')
      }
    }
  } else {
    if (document.activeElement === lastElement) {
      event.preventDefault()
      firstElement?.focus()
      
      // Announce focus change for screen readers
      if (import.meta.env.DEV) {
        console.log('Focus trapped: moved to first element')
      }
    }
  }
}

// Prevent body scrolling
const preventBodyScroll = () => {
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
  document.body.style.overflow = 'hidden'
  document.body.style.paddingRight = `${scrollbarWidth}px`
}

const restoreBodyScroll = () => {
  document.body.style.overflow = ''
  document.body.style.paddingRight = ''
}

// Performance monitoring for overlay operations
const measurePerformance = async (operation: string, fn: () => Promise<void> | void) => {
  const startTime = performance.now()
  
  try {
    await fn()
    
    const endTime = performance.now()
    const duration = endTime - startTime
    
    if (import.meta.env.DEV) {
      console.log(`PopupOverlay ${operation}: ${duration.toFixed(2)}ms`)
      
      // Log warning if operation is slow
      if (duration > 16.67) { // 60fps = 16.67ms per frame
        console.warn(`PopupOverlay ${operation} took ${duration.toFixed(2)}ms (>16.67ms target)`)
      }
    }
  } catch (error) {
    console.error(`PopupOverlay ${operation} error:`, error)
  }
}

// Watch for isOpen changes to manage focus and scrolling with performance monitoring
watch(() => props.isOpen, async (newValue) => {
  if (newValue) {
    await measurePerformance('open', async () => {
      // Store current active element
      previousActiveElement = document.activeElement as HTMLElement
      
      // Prevent body scrolling
      preventBodyScroll()
      
      // Focus the overlay after it's rendered
      await nextTick()
      const overlay = document.querySelector('.popup-overlay') as HTMLElement
      overlay?.focus()
    })
  } else {
    await measurePerformance('close', async () => {
      // Restore body scrolling
      restoreBodyScroll()
      
      // Restore focus to previous element
      if (previousActiveElement) {
        previousActiveElement.focus()
        previousActiveElement = null
      }
    })
  }
})

onMounted(() => {
  document.addEventListener('keydown', handleEscapeKey)
  document.addEventListener('keydown', trapFocus)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscapeKey)
  document.removeEventListener('keydown', trapFocus)
  restoreBodyScroll()
})
</script>
<style scop
ed>
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
  overscroll-behavior: contain;
  /* Performance optimizations */
  contain: layout style paint;
  will-change: opacity, backdrop-filter;
  transform: translateZ(0);
}

.popup-content {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  overflow-y: auto;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(25px) saturate(180%);
  -webkit-backdrop-filter: blur(25px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 24px;
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.25), 
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(255, 255, 255, 0.2) inset;
  will-change: transform, opacity;
  contain: layout style paint;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Optimized Animations for 60fps */
.popup-overlay-enter-active,
.popup-overlay-leave-active {
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1), 
              backdrop-filter 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.popup-overlay-enter-active .popup-content,
.popup-overlay-leave-active .popup-content {
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1), 
              transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.popup-overlay-enter-from,
.popup-overlay-leave-to {
  opacity: 0;
  backdrop-filter: blur(0px);
  -webkit-backdrop-filter: blur(0px);
}

.popup-overlay-enter-from .popup-content,
.popup-overlay-leave-to .popup-content {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}

/* Responsive design */
@media (max-width: 1024px) {
  .popup-content {
    max-width: 85vw;
  }
}

@media (max-width: 768px) {
  .popup-overlay {
    padding: 0.5rem;
    align-items: flex-start;
    padding-top: 2rem;
  }
  
  .popup-content {
    max-width: 95vw;
    max-height: 90vh;
    border-radius: 8px;
    width: 100%;
  }
}

@media (max-width: 480px) {
  .popup-overlay {
    padding: 0.25rem;
    padding-top: 1rem;
  }
  
  .popup-content {
    max-width: 98vw;
    max-height: 95vh;
    border-radius: 6px;
  }
}

/* Enhanced reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .popup-overlay-enter-active,
  .popup-overlay-leave-active,
  .popup-overlay-enter-active .popup-content,
  .popup-overlay-leave-active .popup-content {
    transition: none !important;
    animation: none !important;
  }
  
  .popup-overlay {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
  
  .popup-overlay-enter-from,
  .popup-overlay-leave-to {
    opacity: 0;
  }
  
  .popup-overlay-enter-from .popup-content,
  .popup-overlay-leave-to .popup-content {
    opacity: 0;
    transform: none !important;
  }
  
  /* Provide instant visibility for reduced motion users */
  .popup-overlay-enter-to {
    opacity: 1;
  }
  
  .popup-overlay-enter-to .popup-content {
    opacity: 1;
    transform: none;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .popup-overlay {
    background-color: rgba(0, 0, 0, 0.8);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
  
  .popup-content {
    border: 2px solid currentColor;
  }
}

/* Enhanced focus styles for accessibility */
.popup-overlay:focus {
  outline: none;
}

.popup-overlay:focus-visible {
  outline: 3px solid #2563eb; /* Improved contrast and thickness */
  outline-offset: -3px;
}

/* Ensure focus is visible in high contrast mode */
@media (prefers-contrast: high) {
  .popup-overlay:focus-visible {
    outline: 3px solid currentColor;
    outline-offset: -3px;
  }
}

/* Scrollbar styling for popup content */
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

/* Support for Firefox scrollbar */
.popup-content {
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .popup-content {
    background: rgba(30, 30, 30, 0.85);
    color: #f9fafb;
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 
      0 25px 50px -12px rgba(0, 0, 0, 0.5), 
      0 10px 15px -3px rgba(0, 0, 0, 0.3),
      0 0 0 1px rgba(255, 255, 255, 0.05) inset;
  }
  
  .popup-content::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
  }
  
  .popup-content::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  
  .popup-content {
    scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
  }
}
</style>