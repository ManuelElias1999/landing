<template>
  <div class="signup-page">
    <Header />
    <main class="signup-main">
      <div class="container">
        <div class="signup-container">
          <div class="signup-header">
            <h1 class="signup-title">Create Your Account</h1>
            <p class="signup-subtitle">Join Skylos and transform your business with AI</p>
          </div>
          
          <form @submit.prevent="handleSubmit" class="signup-form">
            <div class="form-row">
              <div class="form-group">
                <label for="firstName" class="form-label">First Name</label>
                <input
                  id="firstName"
                  v-model="signUpData.firstName"
                  type="text"
                  class="form-input"
                  :class="{ 'form-input--error': errors.firstName }"
                  placeholder="Enter your first name"
                  required
                />
                <span v-if="errors.firstName" class="form-error">{{ errors.firstName }}</span>
              </div>
              
              <div class="form-group">
                <label for="lastName" class="form-label">Last Name</label>
                <input
                  id="lastName"
                  v-model="signUpData.lastName"
                  type="text"
                  class="form-input"
                  :class="{ 'form-input--error': errors.lastName }"
                  placeholder="Enter your last name"
                  required
                />
                <span v-if="errors.lastName" class="form-error">{{ errors.lastName }}</span>
              </div>
            </div>
            
            <div class="form-group">
              <label for="email" class="form-label">Email Address</label>
              <input
                id="email"
                v-model="signUpData.email"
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
                v-model="signUpData.password"
                type="password"
                class="form-input"
                :class="{ 'form-input--error': errors.password }"
                placeholder="Create a password"
                required
              />
              <span v-if="errors.password" class="form-error">{{ errors.password }}</span>
            </div>
            
            <div class="form-group">
              <label for="confirmPassword" class="form-label">Confirm Password</label>
              <input
                id="confirmPassword"
                v-model="signUpData.confirmPassword"
                type="password"
                class="form-input"
                :class="{ 'form-input--error': errors.confirmPassword }"
                placeholder="Confirm your password"
                required
              />
              <span v-if="errors.confirmPassword" class="form-error">{{ errors.confirmPassword }}</span>
            </div>
            
            <div class="form-actions">
              <CallToAction
                text="Create Account"
                variant="primary"
                size="large"
                :loading="isLoading"
                :disabled="!isFormValid"
                type="submit"
              />
            </div>
            
            <div class="signup-footer">
              <p class="signup-footer-text">
                Already have an account?
                <router-link to="/login" class="signup-link">Sign in here</router-link>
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
import type { SignUpData } from '@/types'

const router = useRouter()
const isLoading = ref(false)

const signUpData = reactive<SignUpData>({
  email: '',
  password: '',
  confirmPassword: '',
  firstName: '',
  lastName: ''
})

const errors = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  general: ''
})

const isFormValid = computed(() => {
  return signUpData.firstName.length > 0 && 
         signUpData.lastName.length > 0 &&
         signUpData.email.length > 0 && 
         signUpData.password.length > 0 &&
         signUpData.confirmPassword.length > 0 &&
         !errors.firstName &&
         !errors.lastName &&
         !errors.email && 
         !errors.password &&
         !errors.confirmPassword
})

const validateForm = () => {
  // Reset errors
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
  
  if (!signUpData.firstName.trim()) {
    errors.firstName = 'First name is required'
  }
  
  if (!signUpData.lastName.trim()) {
    errors.lastName = 'Last name is required'
  }
  
  if (!signUpData.email) {
    errors.email = 'Email is required'
  } else if (!/\S+@\S+\.\S+/.test(signUpData.email)) {
    errors.email = 'Please enter a valid email address'
  }
  
  if (!signUpData.password) {
    errors.password = 'Password is required'
  } else if (signUpData.password.length < 8) {
    errors.password = 'Password must be at least 8 characters'
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(signUpData.password)) {
    errors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
  }
  
  if (!signUpData.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password'
  } else if (signUpData.password !== signUpData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }
  
  return Object.values(errors).every(error => !error)
}

const handleSubmit = async () => {
  if (!validateForm()) return
  
  isLoading.value = true
  errors.general = ''
  
  try {
    await apiService.signUp(signUpData)
    // On successful signup, redirect to home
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
.signup-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-background);
}

.signup-main {
  flex: 1;
  display: flex;
  align-items: center;
  padding: var(--spacing-2xl) 0;
}

.signup-container {
  max-width: 500px;
  margin: 0 auto;
  background-color: var(--color-white);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-lg);
}

.signup-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.signup-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

.signup-subtitle {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  color: var(--color-text-light);
}

.signup-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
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

.signup-footer {
  text-align: center;
  margin-top: var(--spacing-lg);
}

.signup-footer-text {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
}

.signup-link {
  color: var(--color-secondary);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
}

.signup-link:hover {
  color: var(--color-primary);
  text-decoration: underline;
}

@media (max-width: 640px) {
  .signup-container {
    margin: 0 var(--spacing-md);
    padding: var(--spacing-xl);
  }
  
  .signup-title {
    font-size: var(--font-size-2xl);
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
}
</style>