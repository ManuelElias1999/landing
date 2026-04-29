import { describe, it, expect, beforeEach } from 'vitest'
import { SummaryGenerator } from '@/utils/summaryGenerator'
import type { BriefingFormData, ServiceType, ServiceConfiguration } from '@/types/briefing'

describe('SummaryGenerator', () => {
  let mockFormData: BriefingFormData
  let mockServiceConfig: ServiceConfiguration

  beforeEach(() => {
    mockFormData = {
      personalInfo: {
        fullName: 'John Doe',
        email: 'john@example.com',
        phone: '(555) 123-4567',
        company: 'Acme Corp',
        jobTitle: 'CEO'
      },
      companyInfo: {
        industry: 'technology',
        employeeCount: '11-50',
        revenueRange: '1m-10m',
        techStack: ['aws', 'react', 'node']
      },
      solutionNeeds: {
        challenges: ['challenge1', 'challenge2'],
        outcomes: [
          { outcome: 'Improve efficiency', priority: 1 },
          { outcome: 'Reduce costs', priority: 2 }
        ],
        timeline: '3-6-months',
        budgetRange: '50k-100k'
      },
      currentUsage: {
        existingTools: 'Some existing tools',
        previousAttempts: 'no' as any,
        attemptDetails: '',
        technicalTeam: 'full-team'
      },
      metadata: {
        serviceType: 'ai-automations',
        startedAt: new Date(),
        source: 'website'
      }
    }

    mockServiceConfig = {
      id: 'ai-automations',
      name: 'ai-automations',
      displayName: 'AI Automations',
      color: '#667eea',
      icon: '🤖',
      challenges: [
        { id: 'challenge1', label: 'Manual Process Inefficiency' },
        { id: 'challenge2', label: 'Repetitive Task Overhead' }
      ],
      outcomes: [
        { id: 'outcome1', label: 'Process Automation' },
        { id: 'outcome2', label: 'Cost Reduction' }
      ],
      questions: [],
      insights: [
        {
          title: 'Automation Benefits',
          content: 'AI automation can reduce manual work by 70%',
          type: 'benefit'
        }
      ],
      successCriteria: [
        'Reduced manual processing time',
        'Improved accuracy',
        'Cost savings'
      ]
    }
  })

  describe('generateSummary', () => {
    it('should generate a complete briefing summary', () => {
      const summary = SummaryGenerator.generateSummary(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      expect(summary).toHaveProperty('clientOverview')
      expect(summary).toHaveProperty('challengeAnalysis')
      expect(summary).toHaveProperty('solutionRecommendations')
      expect(summary).toHaveProperty('nextSteps')
    })

    it('should generate correct client overview', () => {
      const summary = SummaryGenerator.generateSummary(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      expect(summary.clientOverview.name).toBe('John Doe')
      expect(summary.clientOverview.company).toBe('Acme Corp')
      expect(summary.clientOverview.industry).toBe('technology')
      expect(summary.clientOverview.size).toBe('11-50')
    })

    it('should generate challenge analysis with correct urgency', () => {
      const summary = SummaryGenerator.generateSummary(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      expect(summary.challengeAnalysis.primaryChallenges).toEqual(['challenge1', 'challenge2'])
      expect(summary.challengeAnalysis.urgencyLevel).toBe('medium')
      expect(summary.challengeAnalysis.impactAssessment).toContain('AI Automations')
    })

    it('should assess urgency correctly based on timeline', () => {
      // Test high urgency
      mockFormData.solutionNeeds.timeline = 'immediate'
      let summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.urgencyLevel).toBe('high')

      // Test medium urgency
      mockFormData.solutionNeeds.timeline = '3-6-months'
      summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.urgencyLevel).toBe('medium')

      // Test low urgency
      mockFormData.solutionNeeds.timeline = 'over-12-months'
      summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.urgencyLevel).toBe('low')
    })

    it('should generate solution recommendations', () => {
      const summary = SummaryGenerator.generateSummary(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      expect(summary.solutionRecommendations.primarySolutions).toContain('Custom AI Automations Implementation')
      expect(summary.solutionRecommendations.implementationApproach).toContain('Comprehensive phased implementation')
      expect(summary.solutionRecommendations.estimatedTimeline).toBe('3-6-months')
      expect(summary.solutionRecommendations.expectedBenefits.length).toBeGreaterThan(0)
    })

    it('should generate appropriate next steps', () => {
      const summary = SummaryGenerator.generateSummary(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      expect(summary.nextSteps.meetingType).toContain('Discovery Session')
      expect(summary.nextSteps.preparationItems.length).toBeGreaterThan(0)
      expect(summary.nextSteps.discussionTopics.length).toBeGreaterThan(0)
    })
  })

  describe('urgency assessment', () => {
    it('should return high urgency for immediate timeline', () => {
      mockFormData.solutionNeeds.timeline = 'immediate'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.urgencyLevel).toBe('high')
    })

    it('should return high urgency for 1-3 months timeline', () => {
      mockFormData.solutionNeeds.timeline = '1-3-months'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.urgencyLevel).toBe('high')
    })

    it('should return medium urgency for many challenges', () => {
      mockFormData.solutionNeeds.challenges = ['c1', 'c2', 'c3', 'c4']
      mockFormData.solutionNeeds.timeline = 'over-12-months'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.urgencyLevel).toBe('medium')
    })
  })

  describe('industry-specific insights', () => {
    it('should generate technology industry insights', () => {
      mockFormData.companyInfo.industry = 'technology'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.impactAssessment).toContain('technology sector')
    })

    it('should generate healthcare industry insights', () => {
      mockFormData.companyInfo.industry = 'healthcare'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.impactAssessment).toContain('healthcare organizations')
    })

    it('should generate finance industry insights', () => {
      mockFormData.companyInfo.industry = 'finance'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.impactAssessment).toContain('financial services')
    })
  })

  describe('company size insights', () => {
    it('should generate startup insights for small companies', () => {
      mockFormData.companyInfo.employeeCount = '1-10'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.impactAssessment).toContain('startup')
    })

    it('should generate enterprise insights for large companies', () => {
      mockFormData.companyInfo.employeeCount = '5000+'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.challengeAnalysis.impactAssessment).toContain('enterprise')
    })
  })

  describe('meeting type determination', () => {
    it('should recommend 60-minute consultation for complex cases', () => {
      mockFormData.solutionNeeds.challenges = ['c1', 'c2', 'c3', 'c4', 'c5']
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.nextSteps.meetingType).toContain('60-minute')
    })

    it('should recommend 60-minute consultation for large companies', () => {
      mockFormData.companyInfo.employeeCount = '5000+'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.nextSteps.meetingType).toContain('60-minute')
    })

    it('should recommend 45-minute session for simpler cases', () => {
      mockFormData.solutionNeeds.challenges = ['c1', 'c2']
      mockFormData.companyInfo.employeeCount = '11-50'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.nextSteps.meetingType).toContain('45-minute')
    })
  })

  describe('service-specific solutions', () => {
    it('should include AI automation specific solutions', () => {
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.solutionRecommendations.primarySolutions).toContain('Process Automation Framework')
    })

    it('should include data analysis specific solutions for data analysis service', () => {
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-data-analysis', mockServiceConfig)
      expect(summary.solutionRecommendations.primarySolutions).toContain('Advanced Analytics Platform')
    })

    it('should include conversational agents specific solutions', () => {
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-conversational-agents', mockServiceConfig)
      expect(summary.solutionRecommendations.primarySolutions).toContain('Intelligent Chatbot Development')
    })
  })

  describe('implementation approach', () => {
    it('should modify approach based on company size', () => {
      mockFormData.companyInfo.employeeCount = '1-10'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.solutionRecommendations.implementationApproach).toContain('lean implementation')
    })

    it('should modify approach for enterprise companies', () => {
      mockFormData.companyInfo.employeeCount = '5000+'
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.solutionRecommendations.implementationApproach).toContain('enterprise-grade governance')
    })

    it('should consider previous experience', () => {
      mockFormData.currentUsage.previousAttempts = 'yes' as any
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      expect(summary.solutionRecommendations.implementationApproach).toContain('lessons learned')
    })
  })

  describe('generatePersonalizedInsights', () => {
    it('should generate industry-specific insights', () => {
      const insights = SummaryGenerator.generatePersonalizedInsights(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      const industryInsight = insights.find(i => i.title.includes('Technology Industry'))
      expect(industryInsight).toBeDefined()
      expect(industryInsight?.type).toBe('recommendation')
    })

    it('should generate company size insights', () => {
      const insights = SummaryGenerator.generatePersonalizedInsights(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      const sizeInsight = insights.find(i => i.title.includes('Company Scale'))
      expect(sizeInsight).toBeDefined()
      expect(sizeInsight?.type).toBe('benefit')
    })

    it('should generate tech stack insights', () => {
      const insights = SummaryGenerator.generatePersonalizedInsights(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      const techInsight = insights.find(i => i.title.includes('Technology Integration'))
      expect(techInsight).toBeDefined()
      expect(techInsight?.type).toBe('recommendation')
    })

    it('should generate timeline insights', () => {
      const insights = SummaryGenerator.generatePersonalizedInsights(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      const timelineInsight = insights.find(i => i.title.includes('Timeline Optimization'))
      expect(timelineInsight).toBeDefined()
      expect(timelineInsight?.type).toBe('timeline')
    })

    it('should not generate insights for empty tech stack', () => {
      mockFormData.companyInfo.techStack = []
      const insights = SummaryGenerator.generatePersonalizedInsights(
        mockFormData,
        'ai-automations',
        mockServiceConfig
      )

      const techInsight = insights.find(i => i.title.includes('Technology Integration'))
      expect(techInsight).toBeUndefined()
    })
  })

  describe('preparation items', () => {
    it('should include base preparation items', () => {
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      
      expect(summary.nextSteps.preparationItems).toContain('Current process documentation')
      expect(summary.nextSteps.preparationItems).toContain('Key stakeholder availability')
      expect(summary.nextSteps.preparationItems).toContain('Budget and timeline expectations')
    })

    it('should include service-specific preparation items', () => {
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      
      expect(summary.nextSteps.preparationItems).toContain('Existing automation tools inventory')
    })
  })

  describe('discussion topics', () => {
    it('should include base discussion topics', () => {
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      
      expect(summary.nextSteps.discussionTopics).toContain('Technical requirements and architecture')
      expect(summary.nextSteps.discussionTopics).toContain('Implementation timeline and milestones')
      expect(summary.nextSteps.discussionTopics).toContain('Success metrics and KPIs')
    })

    it('should include service-specific discussion topics', () => {
      const summary = SummaryGenerator.generateSummary(mockFormData, 'ai-automations', mockServiceConfig)
      
      expect(summary.nextSteps.discussionTopics).toContain('Process automation opportunities')
    })
  })
})