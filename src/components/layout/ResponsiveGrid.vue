<template>
  <div 
    class="responsive-grid"
    :class="gridClasses"
    :style="gridStyles"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useResponsive, useResponsiveGrid } from '@/composables/useResponsive'

interface Props {
  columns?: {
    xs?: number
    sm?: number
    md?: number
    lg?: number
    xl?: number
    '2xl'?: number
  }
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  minItemWidth?: number
  maxColumns?: number
  autoFit?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  columns: () => ({ xs: 1, sm: 2, md: 2, lg: 3, xl: 4 }),
  gap: 'md',
  minItemWidth: 280,
  maxColumns: 4,
  autoFit: false
})

const { currentBreakpoint, isMobile, isTablet } = useResponsive()
const { columns: autoColumns, gridTemplateColumns } = useResponsiveGrid(
  props.minItemWidth, 
  props.maxColumns
)

const gridClasses = computed(() => {
  return {
    'grid-auto-fit': props.autoFit,
    [`gap-${props.gap}`]: props.gap !== 'none',
    'mobile': isMobile.value,
    'tablet': isTablet.value,
    [`breakpoint-${currentBreakpoint.value}`]: true
  }
})

const gridStyles = computed(() => {
  const styles: Record<string, string> = {}
  
  if (props.autoFit) {
    styles.gridTemplateColumns = gridTemplateColumns.value
  } else {
    // Use responsive column configuration
    const currentColumns = props.columns[currentBreakpoint.value] || 
                          props.columns.lg || 
                          props.columns.md || 
                          props.columns.sm || 
                          props.columns.xs || 
                          1
    
    styles.gridTemplateColumns = `repeat(${currentColumns}, 1fr)`
  }
  
  return styles
})
</script>

<style scoped>
.responsive-grid {
  display: grid;
  width: 100%;
}

/* Gap variants */
.gap-xs {
  gap: 0.5rem;
}

.gap-sm {
  gap: 0.75rem;
}

.gap-md {
  gap: 1rem;
}

.gap-lg {
  gap: 1.5rem;
}

.gap-xl {
  gap: 2rem;
}

/* Auto-fit grid */
.grid-auto-fit {
  grid-template-columns: repeat(auto-fit, minmax(var(--min-item-width, 280px), 1fr));
}

/* Responsive gap adjustments */
@media (max-width: 768px) {
  .gap-md {
    gap: 0.75rem;
  }
  
  .gap-lg {
    gap: 1rem;
  }
  
  .gap-xl {
    gap: 1.25rem;
  }
}

@media (max-width: 640px) {
  .gap-sm {
    gap: 0.5rem;
  }
  
  .gap-md {
    gap: 0.625rem;
  }
  
  .gap-lg {
    gap: 0.75rem;
  }
  
  .gap-xl {
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .gap-xs {
    gap: 0.375rem;
  }
  
  .gap-sm {
    gap: 0.375rem;
  }
  
  .gap-md {
    gap: 0.5rem;
  }
  
  .gap-lg {
    gap: 0.625rem;
  }
  
  .gap-xl {
    gap: 0.75rem;
  }
}

/* Mobile-specific optimizations */
.mobile {
  /* Force single column on very small screens for complex content */
}

.mobile.gap-md,
.mobile.gap-lg,
.mobile.gap-xl {
  gap: 1rem;
}

/* Tablet optimizations */
.tablet {
  /* Tablet-specific grid adjustments */
}

/* Breakpoint-specific adjustments */
.breakpoint-xs {
  grid-template-columns: 1fr !important;
}

.breakpoint-sm {
  /* Small device adjustments */
}

/* Dense grid for mobile */
@media (max-width: 480px) {
  .responsive-grid {
    grid-auto-rows: min-content;
  }
}

/* Landscape mobile optimization */
@media (max-height: 500px) and (orientation: landscape) {
  .gap-md,
  .gap-lg,
  .gap-xl {
    gap: 0.5rem;
  }
}
</style>