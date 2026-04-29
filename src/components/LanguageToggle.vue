<template>
  <div class="language-toggle">
    <button 
      class="language-button"
      :class="{ 'language-button--active': isLanguage('en') }"
      @click="setLanguage('en')"
      aria-label="Switch to English"
    >
      EN
    </button>
    <button 
      class="language-button"
      :class="{ 'language-button--active': isLanguage('es') }"
      @click="setLanguage('es')"
      aria-label="Cambiar a Español"
    >
      ES
    </button>
  </div>
</template>

<script setup lang="ts">
import { useLanguage } from '@/composables/useLanguage'

const { setLanguage, isLanguage } = useLanguage()
</script>

<style scoped>
.language-toggle {
  display: flex;
  gap: 0;
  border: 2px solid var(--color-gray-200);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  background-color: var(--color-background);
}

.language-button {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  padding: var(--spacing-xs) var(--spacing-sm);
  border: none;
  background-color: transparent;
  color: var(--color-gray-600);
  cursor: pointer;
  transition: all var(--transition-fast);
  min-width: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.language-button:hover {
  background-color: var(--color-gray-100);
  color: var(--color-primary);
}

.language-button--active {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.language-button--active:hover {
  background-color: var(--color-primary);
  color: var(--color-white);
}

@media (max-width: 768px) {
  .language-button {
    font-size: var(--font-size-base);
    padding: var(--spacing-sm) var(--spacing-md);
    min-width: 3rem;
    font-weight: var(--font-weight-semibold);
  }
}

@media (max-width: 640px) {
  .language-toggle {
    border-width: 2px;
  }
  
  .language-button {
    font-size: var(--font-size-lg);
    padding: var(--spacing-md) var(--spacing-lg);
    min-width: 3.5rem;
    font-weight: var(--font-weight-bold);
  }
}
</style>