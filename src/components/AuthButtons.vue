<template>
  <div class="auth-buttons">
    <button
      v-if="showLogin"
      @click="handleLoginClick"
      class="auth-button auth-button--login"
      type="button"
    >
      Login
    </button>
    <button
      v-if="showSignUp"
      @click="handleSignUpClick"
      class="auth-button auth-button--signup"
      type="button"
    >
      Sign Up
    </button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { AuthButtonsProps } from '@/types'

const props = withDefaults(defineProps<AuthButtonsProps>(), {
  showLogin: true,
  showSignUp: true
})

const router = useRouter()

const handleLoginClick = () => {
  if (props.onLoginClick) {
    props.onLoginClick()
  } else {
    router.push('/login')
  }
}

const handleSignUpClick = () => {
  if (props.onSignUpClick) {
    props.onSignUpClick()
  } else {
    router.push('/signup')
  }
}
</script>

<style scoped>
.auth-buttons {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.auth-button {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--border-radius-lg);
  transition: all var(--transition-normal);
  cursor: pointer;
  text-align: center;
  white-space: nowrap;
  user-select: none;
  outline: none;
  border: 2px solid transparent;
  min-height: 2.5rem;
}

.auth-button:focus-visible {
  outline: 2px solid var(--color-secondary);
  outline-offset: 2px;
}

.auth-button--login {
  background-color: transparent;
  color: var(--color-primary);
  border-color: transparent;
}

.auth-button--login:hover {
  background-color: var(--color-gray-100);
  transform: translateY(-1px);
}

.auth-button--signup {
  background-color: var(--color-secondary);
  color: var(--color-white);
  border-color: var(--color-secondary);
}

.auth-button--signup:hover {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

@media (max-width: 640px) {
  .auth-buttons {
    gap: var(--spacing-sm);
  }
  
  .auth-button {
    font-size: var(--font-size-sm);
    padding: var(--spacing-xs) var(--spacing-md);
    min-height: 2rem;
  }
}
</style>