<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup lang="ts">
// Main application component
// This serves as the root container for all views
// Global error handling and app-wide state can be managed here
</script>

<style>
@import './assets/css/variables.css';
@import './assets/css/base.css';

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Global utility classes */
.text-center {
  text-align: center;
}

.text-left {
  text-align: left;
}

.text-right {
  text-align: right;
}

.flex {
  display: flex;
}

.flex-col {
  flex-direction: column;
}

.items-center {
  align-items: center;
}

.justify-center {
  justify-content: center;
}

.justify-between {
  justify-content: space-between;
}

.w-full {
  width: 100%;
}

.h-full {
  height: 100%;
}

.hidden {
  display: none;
}

@media (max-width: 640px) {
  .sm\:hidden {
    display: none;
  }
  
  .sm\:block {
    display: block;
  }
}

@media (max-width: 768px) {
  .md\:hidden {
    display: none;
  }
  
  .md\:block {
    display: block;
  }
}

@media (max-width: 1024px) {
  .lg\:hidden {
    display: none;
  }
  
  .lg\:block {
    display: block;
  }
}
</style>