<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <h3 class="brand-text">Skylos</h3>
          <p class="brand-description">
            {{ t('footer.brandDescription') }}
          </p>
        </div>
        
        <div class="footer-links">
          <div class="footer-section">
            <h4 class="footer-section-title">{{ t('footer.company.title') }}</h4>
            <ul class="footer-nav">
              <li><a href="#about" class="footer-link">{{ t('footer.company.aboutUs') }}</a></li>
              <li><a href="#services" class="footer-link">{{ t('footer.company.services') }}</a></li>
              <li><a href="#case-studies" class="footer-link">{{ t('footer.company.caseStudies') }}</a></li>
              <li><a href="#careers" class="footer-link">{{ t('footer.company.careers') }}</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-section-title">{{ t('footer.solutions.title') }}</h4>
            <ul class="footer-nav">
              <li><a href="#ai-development" class="footer-link">{{ t('footer.solutions.aiDevelopment') }}</a></li>
              <li><a href="#data-analytics" class="footer-link">{{ t('footer.solutions.dataAnalytics') }}</a></li>
              <li><a href="#integration" class="footer-link">{{ t('footer.solutions.integration') }}</a></li>
              <li><a href="#consulting" class="footer-link">{{ t('footer.solutions.consulting') }}</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-section-title">{{ t('footer.contact.title') }}</h4>
            <div class="contact-info">
              <p class="contact-item">
                <span class="contact-label">{{ t('footer.contact.email') }}</span>
                <a href="mailto:agency@skylos.solutions" class="footer-link">agency@skylos.solutions</a>
              </p>
              <div class="social-links">
                <a href="https://www.linkedin.com/company/skylos-ai" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <!-- X (Twitter) link - to be added later -->
                <!-- <a href="#" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="X">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a> -->
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <div class="footer-bottom-content">
          <p class="copyright">
            © {{ currentYear }} Skylos. {{ t('footer.copyright') }}.
          </p>
          <div class="footer-bottom-links">
            <a href="#privacy" class="footer-link">{{ t('footer.privacyPolicy') }}</a>
            <a href="#terms" class="footer-link">{{ t('footer.termsOfService') }}</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '@/composables/useLanguage'

const { t } = useLanguage()
const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer {
  background-color: var(--color-primary);
  color: var(--color-white);
  padding: var(--spacing-3xl) 0 var(--spacing-xl);
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--spacing-3xl);
  margin-bottom: var(--spacing-2xl);
}

.footer-brand {
  max-width: 300px;
}

.brand-text {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-white);
  margin-bottom: var(--spacing-md);
}

.brand-description {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  color: var(--color-gray-300);
  line-height: var(--line-height-relaxed);
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-xl);
}

.footer-section-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-white);
  margin-bottom: var(--spacing-md);
}

.footer-nav {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-nav li {
  margin-bottom: var(--spacing-sm);
}

.footer-link {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  color: var(--color-gray-300);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer-link:hover {
  color: var(--color-white);
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.contact-item {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-base);
  color: var(--color-gray-300);
  margin: 0;
}

.contact-label {
  font-weight: var(--font-weight-medium);
  margin-right: var(--spacing-sm);
}

.social-links {
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-xs);
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  color: var(--color-gray-300);
  transition: all var(--transition-fast);
}

.social-link:hover {
  background-color: rgba(255, 255, 255, 0.2);
  color: var(--color-white);
  transform: translateY(-2px);
}

.social-link svg {
  width: 20px;
  height: 20px;
}

.footer-bottom {
  border-top: 1px solid var(--color-gray-600);
  padding-top: var(--spacing-lg);
}

.footer-bottom-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.copyright {
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-sm);
  color: var(--color-gray-400);
  margin: 0;
}

.footer-bottom-links {
  display: flex;
  gap: var(--spacing-lg);
}

.footer-bottom-links .footer-link {
  font-size: var(--font-size-sm);
}

@media (max-width: 768px) {
  .footer {
    padding: var(--spacing-2xl) 0 var(--spacing-lg);
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: var(--spacing-2xl);
  }
  
  .footer-links {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--spacing-lg);
  }
  
  .footer-bottom-content {
    flex-direction: column;
    text-align: center;
  }
  
  .footer-bottom-links {
    justify-content: center;
  }
}
</style>