<template>
  <section class="team-expertise">
    <!-- Geometric Decorations -->
    <div class="geometric-decoration team-decoration-1" ref="teamDecoration1">
      <img src="/Images/correct images/technology (18).png" alt="Geometric decoration">
    </div>
    <div class="geometric-decoration team-decoration-2" ref="teamDecoration2">
      <img src="/Images/correct images/technology (19).png" alt="Geometric decoration">
    </div>
    
    <div class="container">
      <!-- Team Overview Section -->
      <div class="team-overview">
        <div class="team-stats">
          <div class="collective-experience">
            <h2 class="section-title">{{ t('team.title') }}</h2>
            <p class="section-subtitle">
              {{ t('team.subtitle') }}
            </p>
          </div>
          
          <div class="team-metrics">
            <div class="metric">
              <span class="metric-number">20+</span>
              <span class="metric-label">{{ t('team.metrics.projects') }}</span>
            </div>
            <div class="metric">
              <span class="metric-number">3</span>
              <span class="metric-label">{{ t('team.metrics.specializations') }}</span>
            </div>
            <div class="metric">
              <span class="metric-number">100%</span>
              <span class="metric-label">{{ t('team.metrics.successRate') }}</span>
            </div>
          </div>
        </div>
        
        <div class="team-value-prop">
          <h3 class="value-title">{{ t('team.valueTitle') }}</h3>
          <div class="value-points">
            <div class="value-point">
              <div class="value-icon">🎯</div>
              <div class="value-content">
                <h4>{{ t('team.values.expertise.title') }}</h4>
                <p>{{ t('team.values.expertise.description') }}</p>
              </div>
            </div>
            <div class="value-point">
              <div class="value-icon">⚡</div>
              <div class="value-content">
                <h4>{{ t('team.values.trackRecord.title') }}</h4>
                <p>{{ t('team.values.trackRecord.description') }}</p>
              </div>
            </div>
            <div class="value-point">
              <div class="value-icon">🚀</div>
              <div class="value-content">
                <h4>{{ t('team.values.innovation.title') }}</h4>
                <p>{{ t('team.values.innovation.description') }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Individual Team Members -->
      <div class="team-members">
        <div class="team-member" data-specialty="blockchain">
          <div class="member-avatar">
            <div class="avatar-placeholder">
              <div class="avatar-icon">👨‍💻</div>
            </div>
            <div class="specialty-badge">Blockchain</div>
          </div>
          <div class="member-info">
            <h4 class="member-name">Manuel Elias</h4>
            <p class="member-title">CEO & Blockchain Solutions Expert</p>
            <div class="member-credentials">
              <div class="credential">
                <span class="credential-icon">⛓️</span>
                <span>5+ Years Web3 Development</span>
              </div>
              <div class="credential">
                <span class="credential-icon">🏆</span>
                <span>International Hackathons & Contests</span>
              </div>
              <div class="credential">
                <span class="credential-icon">🌐</span>
                <span>Active Blockchain Ecosystem Member</span>
              </div>
              <div class="credential">
                <span class="credential-icon">💡</span>
                <span>Core Team Ethereum Bolivia</span>
              </div>
            </div>
            <div class="member-expertise">
              <span class="expertise-tag">Web3</span>
              <span class="expertise-tag">Smart Contracts</span>
              <span class="expertise-tag">Blockchain</span>
            </div>
          </div>
        </div>

        <div class="team-member" data-specialty="infrastructure">
          <div class="member-avatar">
            <div class="avatar-placeholder">
              <div class="avatar-icon">👨‍💻</div>
            </div>
            <div class="specialty-badge">Infrastructure</div>
          </div>
          <div class="member-info">
            <h4 class="member-name">Claudio Condor</h4>
            <p class="member-title">CTO & Fullstack Developer</p>
            <div class="member-credentials">
              <div class="credential">
                <span class="credential-icon">☁️</span>
                <span>7+ Years Fullstack Development</span>
              </div>
              <div class="credential">
                <span class="credential-icon">🔗</span>
                <span>Infrastructure Solutions Architect</span>
              </div>
              <div class="credential">
                <span class="credential-icon">🌐</span>
                <span>Active Blockchain Ecosystem Member</span>
              </div>
              <div class="credential">
                <span class="credential-icon">🎓</span>
                <span>University Professor</span>
              </div>
            </div>
            <div class="member-expertise">
              <span class="expertise-tag">Google Cloud</span>
              <span class="expertise-tag">Agentic AI</span>
              <span class="expertise-tag">Infrastructure</span>
            </div>
          </div>
        </div>

        <div class="team-member" data-specialty="business-strategy">
          <div class="member-avatar">
            <div class="avatar-placeholder">
              <div class="avatar-icon">👨‍💼</div>
            </div>
            <div class="specialty-badge">Business Strategy</div>
          </div>
          <div class="member-info">
            <h4 class="member-name">Jhonny Lopez</h4>
            <p class="member-title">COO & Business Strategist</p>
            <div class="member-credentials">
              <div class="credential">
                <span class="credential-icon">💼</span>
                <span>7+ Years Entrepreneurship</span>
              </div>
              <div class="credential">
                <span class="credential-icon">🎯</span>
                <span>Project Manager & Product Owner</span>
              </div>
              <div class="credential">
                <span class="credential-icon">🧠</span>
                <span>Deep Business Understanding</span>
              </div>
              <div class="credential">
                <span class="credential-icon">🤖</span>
                <span>Agentic Solutions Implementation</span>
              </div>
            </div>
            <div class="member-expertise">
              <span class="expertise-tag">Business Strategy</span>
              <span class="expertise-tag">Product Management</span>
              <span class="expertise-tag">AI Implementation</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Team Synergy Section -->
      <div class="team-synergy">
        <h3 class="synergy-title">{{ t('team.synergyTitle') }}</h3>
        <div class="synergy-flow">
          <div class="synergy-step">
            <div class="step-icon research">🔬</div>
            <h4>{{ t('team.synergy.research.title') }}</h4>
            <p>{{ t('team.synergy.research.description') }}</p>
          </div>
          <div class="synergy-arrow">→</div>
          <div class="synergy-step">
            <div class="step-icon engineering">⚙️</div>
            <h4>{{ t('team.synergy.implementation.title') }}</h4>
            <p>{{ t('team.synergy.implementation.description') }}</p>
          </div>
          <div class="synergy-arrow">→</div>
          <div class="synergy-step">
            <div class="step-icon strategy">📊</div>
            <h4>{{ t('team.synergy.impact.title') }}</h4>
            <p>{{ t('team.synergy.impact.description') }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { useLanguage } from '@/composables/useLanguage'

const { t } = useLanguage()
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

// Template refs
const teamDecoration1 = ref<HTMLElement>()
const teamDecoration2 = ref<HTMLElement>()

onMounted(() => {
  // Entrance animations for decorations
  const decorations = [teamDecoration1, teamDecoration2]
  
  decorations.forEach((decoration, index) => {
    if (decoration.value) {
      gsap.fromTo(decoration.value, {
        opacity: 0,
        y: 30 + (index * 10)
      }, {
        opacity: 0.9,
        y: 0,
        duration: 1.2 + (index * 0.2),
        delay: index * 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: '.team-expertise',
          start: 'top 75%',
          end: 'bottom 25%',
          toggleActions: 'play none none reverse'
        }
      })
    }
  })

  // Floating animations
  gsap.to('.team-expertise .geometric-decoration:nth-child(1)', {
    y: '+=15',
    x: '+=8',
    rotation: '+=6',
    duration: 5.2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  })

  gsap.to('.team-expertise .geometric-decoration:nth-child(2)', {
    y: '+=18',
    x: '-=6',
    rotation: '-=4',
    duration: 4.8,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.8
  })

  // Slow rotation
  gsap.to('.team-expertise .geometric-decoration', {
    rotation: '+=360',
    duration: 80,
    ease: "none",
    repeat: -1,
    stagger: 20
  })

  // Team member cards animation
  gsap.fromTo('.team-member', {
    opacity: 0,
    y: 40
  }, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out",
    scrollTrigger: {
      trigger: '.team-members',
      start: 'top 80%',
      end: 'bottom 20%',
      toggleActions: 'play none none reverse'
    }
  })
})
</script>

<style scoped>
.team-expertise {
  padding: var(--spacing-4xl) 0;
  background: linear-gradient(135deg, var(--color-background) 0%, rgba(255, 255, 255, 0.95) 100%);
  position: relative;
  overflow: hidden;
}

.team-overview {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-4xl);
  margin-bottom: var(--spacing-4xl);
  align-items: center;
}

.collective-experience {
  text-align: left;
}

.section-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: var(--spacing-lg);
  line-height: var(--line-height-tight);
}

.section-subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-light);
  line-height: var(--line-height-relaxed);
}

.team-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-xl);
}

.metric {
  text-align: center;
  padding: var(--spacing-xl);
  background: var(--color-white);
  border-radius: var(--border-radius-xl);
  box-shadow: var(--shadow-sm);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.metric-number {
  display: block;
  font-family: var(--font-family-primary);
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-secondary);
  margin-bottom: var(--spacing-sm);
}

.metric-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 500;
}

.team-value-prop {
  background: var(--color-white);
  padding: var(--spacing-3xl);
  border-radius: var(--border-radius-xl);
  box-shadow: var(--shadow-lg);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.value-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--spacing-xl);
  text-align: center;
}

.value-points {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.value-point {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-lg);
}

.value-icon {
  font-size: var(--font-size-2xl);
  background: linear-gradient(135deg, var(--color-secondary), var(--color-primary));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  flex-shrink: 0;
}

.value-content h4 {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

.value-content p {
  color: var(--color-text-light);
  line-height: var(--line-height-relaxed);
}

.team-members {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-4xl);
}

.team-member {
  background: var(--color-white);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-lg);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all var(--transition-normal);
  position: relative;
  overflow: hidden;
}

.team-member::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--color-secondary), var(--color-primary));
  opacity: 0;
  transition: opacity var(--transition-normal);
}

.team-member:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
}

.team-member:hover::before {
  opacity: 1;
}

.member-avatar {
  position: relative;
  margin-bottom: var(--spacing-xl);
  text-align: center;
}

.avatar-placeholder {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--color-secondary), var(--color-primary));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--spacing-md);
  box-shadow: var(--shadow-md);
}

.avatar-icon {
  font-size: var(--font-size-2xl);
  filter: grayscale(1) brightness(2);
}

.specialty-badge {
  display: inline-block;
  background: var(--color-secondary);
  color: var(--color-white);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-full);
  font-size: var(--font-size-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.member-name {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

.member-title {
  color: var(--color-text-light);
  font-size: var(--font-size-base);
  margin-bottom: var(--spacing-lg);
  font-weight: 500;
}

.member-credentials {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
}

.credential {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
}

.credential-icon {
  font-size: var(--font-size-base);
}

.member-expertise {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
}

.expertise-tag {
  background: rgba(var(--color-secondary-rgb), 0.1);
  color: var(--color-secondary);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-full);
  font-size: var(--font-size-xs);
  font-weight: 500;
}

.team-synergy {
  background: var(--color-white);
  padding: var(--spacing-3xl);
  border-radius: var(--border-radius-xl);
  box-shadow: var(--shadow-lg);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.synergy-title {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-primary);
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.synergy-flow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xl);
}

.synergy-step {
  text-align: center;
  flex: 1;
  max-width: 250px;
}

.step-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-xl);
  margin: 0 auto var(--spacing-lg);
  box-shadow: var(--shadow-md);
}

.step-icon.research {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.step-icon.engineering {
  background: linear-gradient(135deg, #f093fb, #f5576c);
}

.step-icon.strategy {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
}

.synergy-step h4 {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

.synergy-step p {
  color: var(--color-text-light);
  line-height: var(--line-height-relaxed);
  font-size: var(--font-size-sm);
}

.synergy-arrow {
  font-size: var(--font-size-xl);
  color: var(--color-secondary);
  font-weight: 600;
}

/* Geometric Decorations */
.geometric-decoration {
  position: absolute;
  pointer-events: none;
  z-index: 15;
  opacity: 0.9;
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.15));
  will-change: transform;
}

.geometric-decoration img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: brightness(1.2) contrast(1.2) saturate(1.1);
}

.team-overview,
.team-members,
.team-synergy {
  position: relative;
  z-index: 20;
}

.team-decoration-1 {
  top: 15%;
  right: 5%;
  width: 300px;
  height: 300px;
  z-index: 15;
  transform: rotate(-30deg);
}

.team-decoration-2 {
  bottom: 20%;
  left: 5%;
  width: 280px;
  height: 280px;
  z-index: 15;
  transform: rotate(45deg);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .team-overview {
    grid-template-columns: 1fr;
    gap: var(--spacing-2xl);
    text-align: center;
  }
  
  .team-members {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
  
  .synergy-flow {
    flex-direction: column;
    gap: var(--spacing-lg);
  }
  
  .synergy-arrow {
    transform: rotate(90deg);
  }
}

@media (max-width: 768px) {
  .section-title {
    font-size: var(--font-size-3xl);
  }
  
  .team-metrics {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
  
  .value-points {
    gap: var(--spacing-md);
  }
  
  .team-members {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: var(--spacing-md);
    padding: var(--spacing-md) 0 var(--spacing-xl);
    -webkit-overflow-scrolling: touch;
    
    /* Hide scrollbar */
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  
  .team-members::-webkit-scrollbar {
    display: none;
  }
  
  .team-member {
    min-width: 85%;
    scroll-snap-align: center;
    margin-right: 0;
  }
  
  .team-decoration-1 {
    width: 400px;
    height: 400px;
    top: -15%;
    right: -35%;
  }
  
  .team-decoration-2 {
    width: 350px;
    height: 350px;
    bottom: -20%;
    left: -40%;
  }
}
</style>