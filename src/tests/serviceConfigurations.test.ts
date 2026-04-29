import { describe, it, expect } from 'vitest'
import { 
  serviceConfigurations,
  getServiceConfiguration,
  getAllServiceTypes,
  getServiceDisplayName,
  getServiceColor,
  getServiceIcon
} from '@/services/serviceConfigurations'
import type { ServiceType } from '@/types/briefing'

describe('Service Configurations', () => {
  describe('serviceConfigurations object', () => {
    it('should contain all 6 service types', () => {
      const expectedServices: ServiceType[] = [
        'ai-automations',
        'ai-data-analysis',
        'ai-conversational-agents',
        'ai-agents',
        'ai-operations-optimizations',
        'web3-solutions'
      ]
      
      const actualServices = Object.keys(serviceConfigurations) as ServiceType[]
      expect(actualServices).toHaveLength(6)
      expectedServices.forEach(service => {
        expect(actualServices).toContain(service)
      })
    })

    it('should have valid configuration structure for each service', () => {
      Object.values(serviceConfigurations).forEach(config => {
        expect(config).toHaveProperty('id')
        expect(config).toHaveProperty('name')
        expect(config).toHaveProperty('displayName')
        expect(config).toHaveProperty('color')
        expect(config).toHaveProperty('icon')
        expect(config).toHaveProperty('challenges')
        expect(config).toHaveProperty('outcomes')
        expect(config).toHaveProperty('questions')
        expect(config).toHaveProperty('insights')
        expect(config).toHaveProperty('successCriteria')
        
        // Validate arrays are not empty
        expect(config.challenges.length).toBeGreaterThan(0)
        expect(config.outcomes.length).toBeGreaterThan(0)
        expect(config.questions.length).toBeGreaterThan(0)
        expect(config.insights.length).toBeGreaterThan(0)
        expect(config.successCriteria.length).toBeGreaterThan(0)
      })
    })
  })

  describe('getServiceConfiguration', () => {
    it('should return correct configuration for valid service type', () => {
      const config = getServiceConfiguration('ai-automations')
      expect(config.id).toBe('ai-automations')
      expect(config.name).toBe('AI Automations')
      expect(config.displayName).toBe('AI Automations')
    })

    it('should return configuration with proper challenge structure', () => {
      const config = getServiceConfiguration('ai-data-analysis')
      config.challenges.forEach(challenge => {
        expect(challenge).toHaveProperty('id')
        expect(challenge).toHaveProperty('label')
        expect(challenge).toHaveProperty('description')
        expect(typeof challenge.id).toBe('string')
        expect(typeof challenge.label).toBe('string')
        expect(typeof challenge.description).toBe('string')
      })
    })

    it('should return configuration with proper outcome structure', () => {
      const config = getServiceConfiguration('ai-conversational-agents')
      config.outcomes.forEach(outcome => {
        expect(outcome).toHaveProperty('id')
        expect(outcome).toHaveProperty('label')
        expect(outcome).toHaveProperty('description')
        expect(typeof outcome.id).toBe('string')
        expect(typeof outcome.label).toBe('string')
        expect(typeof outcome.description).toBe('string')
      })
    })

    it('should return configuration with proper question structure', () => {
      const config = getServiceConfiguration('ai-agents')
      config.questions.forEach(question => {
        expect(question).toHaveProperty('id')
        expect(question).toHaveProperty('type')
        expect(question).toHaveProperty('label')
        expect(typeof question.id).toBe('string')
        expect(typeof question.type).toBe('string')
        expect(typeof question.label).toBe('string')
        
        // Validate question types
        expect(['text', 'email', 'tel', 'textarea', 'select', 'multiselect', 'radio'])
          .toContain(question.type)
      })
    })
  })

  describe('getAllServiceTypes', () => {
    it('should return array of all service types', () => {
      const types = getAllServiceTypes()
      expect(types).toHaveLength(6)
      expect(types).toContain('ai-automations')
      expect(types).toContain('ai-data-analysis')
      expect(types).toContain('ai-conversational-agents')
      expect(types).toContain('ai-agents')
      expect(types).toContain('ai-operations-optimizations')
      expect(types).toContain('web3-solutions')
    })
  })

  describe('getServiceDisplayName', () => {
    it('should return correct display names', () => {
      expect(getServiceDisplayName('ai-automations')).toBe('AI Automations')
      expect(getServiceDisplayName('ai-data-analysis')).toBe('AI Data Analysis')
      expect(getServiceDisplayName('ai-conversational-agents')).toBe('AI Conversational Agents')
      expect(getServiceDisplayName('ai-agents')).toBe('AI Agents')
      expect(getServiceDisplayName('ai-operations-optimizations')).toBe('AI Operations Optimizations')
      expect(getServiceDisplayName('web3-solutions')).toBe('Web3 Solutions')
    })
  })

  describe('getServiceColor', () => {
    it('should return valid hex colors', () => {
      const hexColorRegex = /^#[0-9A-Fa-f]{6}$/
      
      getAllServiceTypes().forEach(serviceType => {
        const color = getServiceColor(serviceType)
        expect(color).toMatch(hexColorRegex)
      })
    })

    it('should return unique colors for each service', () => {
      const colors = getAllServiceTypes().map(type => getServiceColor(type))
      const uniqueColors = [...new Set(colors)]
      expect(uniqueColors).toHaveLength(colors.length)
    })
  })

  describe('getServiceIcon', () => {
    it('should return non-empty icons for all services', () => {
      getAllServiceTypes().forEach(serviceType => {
        const icon = getServiceIcon(serviceType)
        expect(icon).toBeTruthy()
        expect(typeof icon).toBe('string')
        expect(icon.length).toBeGreaterThan(0)
      })
    })
  })

  describe('Service-specific configurations', () => {
    describe('AI Automations', () => {
      const config = getServiceConfiguration('ai-automations')
      
      it('should have automation-specific challenges', () => {
        const challengeIds = config.challenges.map(c => c.id)
        expect(challengeIds).toContain('manual-processes')
        expect(challengeIds).toContain('human-errors')
        expect(challengeIds).toContain('compliance-tracking')
      })

      it('should have automation-specific success criteria', () => {
        expect(config.successCriteria).toContain('Process efficiency gains of 70%+')
        expect(config.successCriteria).toContain('Error reduction of 95%+')
      })
    })

    describe('AI Data Analysis', () => {
      const config = getServiceConfiguration('ai-data-analysis')
      
      it('should have data-specific challenges', () => {
        const challengeIds = config.challenges.map(c => c.id)
        expect(challengeIds).toContain('data-silos')
        expect(challengeIds).toContain('manual-reporting')
        expect(challengeIds).toContain('data-quality')
      })

      it('should have analytics-specific success criteria', () => {
        expect(config.successCriteria).toContain('Decision-making speed improvement of 50%+')
        expect(config.successCriteria).toContain('Predictive model accuracy of 85%+')
      })
    })

    describe('Web3 Solutions', () => {
      const config = getServiceConfiguration('web3-solutions')
      
      it('should have web3-specific challenges', () => {
        const challengeIds = config.challenges.map(c => c.id)
        expect(challengeIds).toContain('centralized-systems')
        expect(challengeIds).toContain('trust-issues')
        expect(challengeIds).toContain('cross-border-friction')
      })

      it('should have blockchain-specific questions', () => {
        const questionIds = config.questions.map(q => q.id)
        expect(questionIds).toContain('web3-use-cases')
        expect(questionIds).toContain('blockchain-experience')
      })
    })
  })

  describe('Configuration completeness', () => {
    it('should have at least 3 challenges per service', () => {
      Object.values(serviceConfigurations).forEach(config => {
        expect(config.challenges.length).toBeGreaterThanOrEqual(3)
      })
    })

    it('should have at least 3 outcomes per service', () => {
      Object.values(serviceConfigurations).forEach(config => {
        expect(config.outcomes.length).toBeGreaterThanOrEqual(3)
      })
    })

    it('should have at least 2 questions per service', () => {
      Object.values(serviceConfigurations).forEach(config => {
        expect(config.questions.length).toBeGreaterThanOrEqual(2)
      })
    })

    it('should have at least 3 insights per service', () => {
      Object.values(serviceConfigurations).forEach(config => {
        expect(config.insights.length).toBeGreaterThanOrEqual(3)
      })
    })

    it('should have at least 3 success criteria per service', () => {
      Object.values(serviceConfigurations).forEach(config => {
        expect(config.successCriteria.length).toBeGreaterThanOrEqual(3)
      })
    })
  })
})