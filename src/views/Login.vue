<template>
  <div class="login-page">
    <Header />
    <main class="login-main">
      <div class="container">
        <div class="login-container">
          <div class="login-header">
            <h1 class="login-title">Welcome Back</h1>
            <p class="login-subtitle">Sign in to your Skylos account</p>
          </div>
          
          <form @submit.prevent="handleSubmit" class="login-form">
            <div class="form-group">
              <label for="email" class="form-label">Email Address</label>
              <input
                id="email"
                v-model="credentials.email"
                type="email"
                class="form-input"
                :class="{ 'form-input--error': errors.email }"
                placeholder="Enter your email"
                required
              />
              <span v-if="errors.email" class="form-error">{{ errors.email }}</span>
            </div>
            
            <div class="form-group">
              <label for="password" class="form-label">Password</label>
              <input
                id="password"
                v-model="credentials.password"
                type="password"
                class="form-input"
                :class="{ 'form-input--error': errors.password }"
                placeholder="Enter your password"
                required
              />
              <span v-if="errors.password" class="form-error">{{ errors.password }}</span>
            </div>
            
            <div class="form-actions">
              <CallToAction
                text="Sign In"
                variant="primary"
                size="large"
                :loading="isLoading"
                :disabled="!isFormValid"
                type="submit"
              />
            </div>
            
            <div class="login-footer">
              <p class="login-footer-text">
                Don't have an account?
                <router-link to="/signup" class="login-link">Sign up here</router-link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import CallToAction from '@/components/CallToAction.vue'
import { apiService } from '@/services/api'
import type { LoginCredentials } from '@/types'

const router = useRouter()
const isLoading = ref(false)

const credentials = reactive<LoginCredentials>({
  email: '',
  password: ''
})

const errors = reactive({
  email: '',
  password: '',
  general: ''
})

const isFormValid = computed(() => {
  return credentials.email.length > 0 && 
         credentials.password.length > 0 && 
         !errors.email && 
         !errors.password
})

const validateForm = () => {
  errors.email = ''
  errors.password = ''
  errors.general = ''
  
  if (!credentials.email) {
    errors.email = 'Email is required'
  } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
    errors.email = 'Please enter a valid email address'
  }
  
  if (!credentials.password) {
    errors.password = 'Password is required'
  } else if (credentials.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }
  
  return !errors.email && !errors.password
}

const handleSubmit = async () => {
  if (!validateForm()) return
  
  isLoading.value = true
  errors.general = ''
  
  try {
    await apiService.login(credentials)
    // On successful login, redirect to home
    router.push('/')
  } catch (error) {
    if (error instanceof Error) {
      errors.general = error.message
    } else {
      errors.general = 'An unexpected error occurred'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-background);
}

.login-main {
  flex: 1;
  display: flex;
  align-items: center;
  padding: var(--spacing-2xl) 0;
}

.login-container {
  max-width: 400px;
  margin: 0 auto;
  background-color: var(--color-white);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-lg);
}

.login-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.login-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

.login-subtitle {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  color: var(--color-text-light);
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.form-label {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
}

.form-input {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  padding: var(--spacing-md);
  border: 2px solid var(--color-gray-300);
  border-radius: var(--border-radius-lg);
  background-color: var(--color-white);
  color: var(--color-text);
  transition: border-color var(--transition-fast);
}

.form-input:focus {
  outline: none;
  border-color: var(--color-secondary);
}

.form-input--error {
  border-color: var(--color-accent);
}

.form-error {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-sm);
  color: var(--color-accent);
}

.form-actions {
  margin-top: var(--spacing-md);
}

.login-footer {
  text-align: center;
  margin-top: var(--spacing-lg);
}

.login-footer-text {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
}

.login-link {
  color: var(--color-secondary);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
}

.login-link:hover {
  color: var(--color-primary);
  text-decoration: underline;
}

@media (max-width: 640px) {
  .login-container {
    margin: 0 var(--spacing-md);
    padding: var(--spacing-xl);
  }
  
  .login-title {
    font-size: var(--font-size-2xl);
  }
}
</style>