<template>
  <Transition
    :name="transitionName"
    mode="out-in"
    @before-enter="onBeforeEnter"
    @enter="onEnter"
    @after-enter="onAfterEnter"
    @before-leave="onBeforeLeave"
    @leave="onLeave"
    @after-leave="onAfterLeave"
  >
    <slot />
  </Transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAnimations } from '@/composables/useAnimations'

interface Props {
  direction?: 'forward' | 'backward'
  type?: 'slide' | 'fade' | 'scale'
  duration?: number
}

const props = withDefaults(defineProps<Props>(), {
  direction: 'forward',
  type: 'slide',
  duration: 300
})

const emit = defineEmits<{
  'transition-start': []
  'transition-end': []
}>()

const { prefersReducedMotion } = useAnimations()

const transitionName = computed(() => {
  if (prefersReducedMotion.value) return 'fade'
  
  const direction = props.direction === 'forward' ? 'next' : 'prev'
  return `step-${props.type}-${direction}`
})

// Transition hooks
const onBeforeEnter = (el: Element) => {
  emit('transition-start')
}

const onEnter = (el: Element, done: () => void) => {
  // Force reflow
  el.offsetHeight
  done()
}

const onAfterEnter = (el: Element) => {
  emit('transition-end')
}

const onBeforeLeave = (el: Element) => {
  // Prepare for leave animation
}

const onLeave = (el: Element, done: () => void) => {
  done()
}

const onAfterLeave = (el: Element) => {
  // Cleanup after leave
}
</script>

<style scoped>
/* Slide transitions */
.step-slide-next-enter-active,
.step-slide-next-leave-active,
.step-slide-prev-enter-active,
.step-slide-prev-leave-active {
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.step-slide-next-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.step-slide-next-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

.step-slide-prev-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.step-slide-prev-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

/* Fade transitions */
.step-fade-next-enter-active,
.step-fade-next-leave-active,
.step-fade-prev-enter-active,
.step-fade-prev-leave-active {
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.2, 1);
}

.step-fade-next-enter-from,
.step-fade-next-leave-to,
.step-fade-prev-enter-from,
.step-fade-prev-leave-to {
  opacity: 0;
}

/* Scale transitions */
.step-scale-next-enter-active,
.step-scale-next-leave-active,
.step-scale-prev-enter-active,
.step-scale-prev-leave-active {
  transition: all 300ms cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.step-scale-next-enter-from,
.step-scale-prev-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

.step-scale-next-leave-to,
.step-scale-prev-leave-to {
  opacity: 0;
  transform: scale(1.1);
}

/* Reduced motion fallback */
@media (prefers-reduced-motion: reduce) {
  .step-slide-next-enter-active,
  .step-slide-next-leave-active,
  .step-slide-prev-enter-active,
  .step-slide-prev-leave-active,
  .step-scale-next-enter-active,
  .step-scale-next-leave-active,
  .step-scale-prev-enter-active,
  .step-scale-prev-leave-active {
    transition: opacity 150ms ease;
  }
  
  .step-slide-next-enter-from,
  .step-slide-next-leave-to,
  .step-slide-prev-enter-from,
  .step-slide-prev-leave-to,
  .step-scale-next-enter-from,
  .step-scale-next-leave-to,
  .step-scale-prev-enter-from,
  .step-scale-prev-leave-to {
    transform: none;
  }
}
</style>