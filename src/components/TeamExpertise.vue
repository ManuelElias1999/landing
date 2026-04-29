<template>
  <section class="team-expertise">
    <div class="container">
      <div class="team-header">
        <h2 class="section-title">
          {{ currentLanguage === 'es' ? 'El equipo detrás de Skylos' : 'The team behind Skylos' }}
        </h2>

        <p class="section-subtitle">
          {{
            currentLanguage === 'es'
              ? 'Un equipo técnico con experiencia real en implementación de soluciones AI y Blockchain en entornos productivos.'
              : 'A technical team with real experience implementing AI and Blockchain solutions in production environments.'
          }}
        </p>
      </div>

      <div class="team-members">
        <article
          v-for="member in members"
          :key="member.name"
          class="team-member"
        >
          <div class="member-photo-wrapper">
            <img
              class="member-photo"
              :src="member.photo"
              :alt="member.name"
            />
          </div>

          <div class="member-info">
            <p class="member-role">{{ member.role }}</p>
            <h3 class="member-name">{{ member.name }}</h3>
            <p class="member-title">{{ member.title }}</p>

            <ul class="member-points">
              <li v-for="point in member.points" :key="point">
                {{ point }}
              </li>
            </ul>

            <div class="member-tags">
              <span
                v-for="tag in member.tags"
                :key="tag"
                class="expertise-tag"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLanguage } from '@/composables/useLanguage'

const { currentLanguage } = useLanguage()

const members = computed(() => [
  {
    name: 'Manuel Elías',
    role: 'CEO',
    title: currentLanguage.value === 'es'
      ? 'Blockchain Architect & Solidity Developer'
      : 'Blockchain Architect & Solidity Developer',
    photo: '/Images/team/manuel.jpg',
    points: currentLanguage.value === 'es'
      ? [
          '5+ años en Blockchain y Smart Contracts',
          'Especialista en DeFi, tokenización y soluciones descentralizadas',
          'Participación y premios en hackathons internacionales'
        ]
      : [
          '5+ years in Blockchain and Smart Contracts',
          'Specialist in DeFi, tokenization, and decentralized solutions',
          'International hackathon experience and awards'
        ],
    tags: ['Blockchain', 'Solidity', 'DeFi']
  },
  {
    name: 'Jhonny López',
    role: 'COO',
    title: currentLanguage.value === 'es'
      ? 'Business Developer & AI Strategist'
      : 'Business Developer & AI Strategist',
    photo: '/Images/team/jhonny.jpg',
    points: currentLanguage.value === 'es'
      ? [
          'Especialista en creación y escalado de empresas',
          'Experiencia en implementación de soluciones tecnológicas',
          'Enfoque en automatización e IA aplicada a negocios'
        ]
      : [
          'Specialist in business creation and scaling',
          'Experience implementing technology solutions',
          'Focused on automation and AI applied to business'
        ],
    tags: ['Business', 'AI Strategy', 'Operations']
  },
  {
    name: 'Claudio Condor',
    role: 'CTO',
    title: currentLanguage.value === 'es'
      ? 'Blockchain & AI Developer'
      : 'Blockchain & AI Developer',
    photo: '/Images/team/claudio.jpg',
    points: currentLanguage.value === 'es'
      ? [
          'Arquitecto de sistemas Blockchain e Inteligencia Artificial',
          'Diseño de protocolos DeFi y soluciones escalables',
          'Enfoque en seguridad, rendimiento y arquitectura robusta'
        ]
      : [
          'Blockchain and Artificial Intelligence systems architect',
          'Design of DeFi protocols and scalable solutions',
          'Focused on security, performance, and robust architecture'
        ],
    tags: ['AI', 'Blockchain', 'Architecture']
  },
  {
    name: 'Fabricio Jallaza',
    role: currentLanguage.value === 'es' ? 'DESARROLLADOR' : 'DEVELOPER',
    title: currentLanguage.value === 'es'
      ? 'Software Engineer & DevOps'
      : 'Software Engineer & DevOps',
    photo: '/Images/team/fabricio.jpg',
    points: currentLanguage.value === 'es'
      ? [
          'Ingeniero de Software con enfoque en soluciones escalables',
          'Experiencia en desarrollo full-stack y automatización',
          'Apasionado por eficiencia, DevOps y mejora continua'
        ]
      : [
          'Software Engineer focused on scalable solutions',
          'Experience in full-stack development and automation',
          'Passionate about efficiency, DevOps, and continuous improvement'
        ],
    tags: ['Full Stack', 'DevOps', 'Cloud']
  }
])
</script>

<style scoped>
.team-expertise {
  padding: var(--spacing-4xl) 0;
  background: linear-gradient(135deg, var(--color-background) 0%, rgba(255, 255, 255, 0.96) 100%);
  position: relative;
  overflow: hidden;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
}

.team-header {
  max-width: 820px;
  margin: 0 auto var(--spacing-3xl);
  text-align: center;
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
  margin: 0;
}

.team-members {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-xl);
}

.team-member {
  background: var(--color-white);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-lg);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all var(--transition-normal);
  position: relative;
  overflow: hidden;
}

.team-member::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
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

.member-photo-wrapper {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  margin: 0 auto var(--spacing-lg);
  padding: 4px;
  background: linear-gradient(135deg, var(--color-secondary), var(--color-primary));
}

.member-photo {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  background: var(--color-background);
}

.member-info {
  text-align: center;
}

.member-role {
  display: inline-block;
  background: var(--color-secondary);
  color: var(--color-white);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-full);
  font-size: var(--font-size-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  margin-bottom: var(--spacing-md);
}

.member-name {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-primary);
  margin: 0 0 var(--spacing-xs);
}

.member-title {
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
  font-weight: 600;
  line-height: 1.4;
  margin: 0 0 var(--spacing-lg);
}

.member-points {
  text-align: left;
  padding-left: 1.1rem;
  margin: 0 0 var(--spacing-lg);
  color: var(--color-text);
  font-size: var(--font-size-sm);
  line-height: 1.55;
}

.member-points li {
  margin-bottom: var(--spacing-sm);
}

.member-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-xs);
}

.expertise-tag {
  background: rgba(var(--color-secondary-rgb), 0.1);
  color: var(--color-secondary);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius-full);
  font-size: var(--font-size-xs);
  font-weight: 600;
}

@media (max-width: 1100px) {
  .team-members {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .section-title {
    font-size: var(--font-size-3xl);
  }

  .team-members {
    grid-template-columns: 1fr;
  }

  .team-member {
    padding: var(--spacing-2xl);
  }
}
</style>