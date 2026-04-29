<template>
  <div 
    class="responsive-container"
    :class="containerClasses"
    :style="containerStyles"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useResponsive } from '@/composables/useResponsive'

interface Props {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  center?: boolean
  fluid?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  maxWidth: 'lg',
  padding: 'md',
  center: true,
  fluid: false
})

const { isMobile, isTablet, currentBreakpoint } = useResponsive()

const containerClasses = computed(() => {
  return {
    'container-fluid': props.fluid,
    'container-centered': props.center,
    [`container-${props.maxWidth}`]: !props.fluid,
    [`padding-${props.padding}`]: props.padding !== 'none',
    'mobile': isMobile.value,
    'tablet': isTablet.value,
    [`breakpoint-${currentBreakpoint.value}`]: true
  }
})

const containerStyles = computed(() => {
  const styles: Record<string, string> = {}
  
  if (props.fluid) {
    styles.maxWidth = '100%'
    styles.width = '100%'
  }
  
  return styles
})
</script>

<style scoped>
.responsive-container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
}

.container-centered {
  margin-left: auto;
  margin-right: auto;
}

/* Max width variants */
.container-sm {
  max-width: 640px;
}

.container-md {
  max-width: 768px;
}

.container-lg {
  max-width: 1024px;
}

.container-xl {
  max-width: 1280px;
}

.container-2xl {
  max-width: 1536px;
}

.container-full {
  max-width: 100%;
}

/* Padding variants */
.padding-sm {
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

.padding-md {
  padding-left: 1rem;
  padding-right: 1rem;
}

.padding-lg {
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

.padding-xl {
  padding-left: 2rem;
  padding-right: 2rem;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .padding-md {
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }
  
  .padding-lg {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  
  .padding-xl {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }
}

@media (max-width: 480px) {
  .padding-sm {
    padding-left: 0.375rem;
    padding-right: 0.375rem;
  }
  
  .padding-md {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
  
  .padding-lg {
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }
  
  .padding-xl {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}

/* Breakpoint-specific styles */
.breakpoint-xs {
  --container-padding: 0.5rem;
}

.breakpoint-sm {
  --container-padding: 0.75rem;
}

.breakpoint-md {
  --container-padding: 1rem;
}

.breakpoint-lg {
  --container-padding: 1.5rem;
}

.breakpoint-xl,
.breakpoint-2xl {
  --container-padding: 2rem;
}

/* Mobile-specific optimizations */
.mobile {
  min-height: 0; /* Allows flex shrinking */
}

.tablet {
  /* Tablet-specific styles can be added here */
}

/* Safe area support for mobile devices */
@supports (padding: max(0px)) {
  .mobile.padding-md,
  .mobile.padding-lg,
  .mobile.padding-xl {
    padding-left: max(var(--container-padding), env(safe-area-inset-left));
    padding-right: max(var(--container-padding), env(safe-area-inset-right));
  }
}
</style>