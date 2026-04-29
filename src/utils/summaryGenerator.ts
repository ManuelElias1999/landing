import type { 
  BriefingFormData, 
  BriefingSummary, 
  ServiceType, 
  InsightTemplate,
  ServiceConfiguration 
} from '@/types/briefing'

export class SummaryGenerator {
  /**
   * Generate a personalized briefing summary based on form data and service configuration
   */
  static generateSummary(
    formData: BriefingFormData,
    serviceType: ServiceType,
    serviceConfig: ServiceConfiguration
  ): BriefingSummary {
    return {
      clientOverview: this.generateClientOverview(formData),
      challengeAnalysis: this.generateChallengeAnalysis(formData, serviceConfig),
      solutionRecommendations: this.generateSolutionRecommendations(formData, serviceType, serviceConfig),
      nextSteps: this.generateNextSteps(formData, serviceType, serviceConfig)
    }
  }

  /**
   * Generate client overview section
   */
  private static generateClientOverview(formData: BriefingFormData) {
    return {
      name: formData.personalInfo.fullName,
      company: formData.personalInfo.company,
      industry: formData.companyInfo.industry,
      size: formData.companyInfo.employeeCount
    }
  }

  /**
   * Generate challenge analysis with urgency assessment
   */
  private static generateChallengeAnalysis(
    formData: BriefingFormData,
    serviceConfig: ServiceConfiguration
  ) {
    const urgencyLevel = this.assessUrgencyLevel(formData)
    const impactAssessment = this.generateImpactAssessment(formData, serviceConfig)

    return {
      primaryChallenges: formData.solutionNeeds.challenges,
      impactAssessment,
      urgencyLevel
    }
  }

  /**
   * Assess urgency level based on timeline and challenges
   */
  private static assessUrgencyLevel(formData: BriefingFormData): 'low' | 'medium' | 'high' {
    const timeline = formData.solutionNeeds.timeline
    const challengeCount = formData.solutionNeeds.challenges.length

    // High urgency indicators
    if (timeline === 'immediate' || timeline === '1-3-months') {
      return 'high'
    }

    // Medium urgency indicators
    if (timeline === '3-6-months' || challengeCount >= 4) {
      return 'medium'
    }

    // Default to low urgency
    return 'low'
  }

  /**
   * Generate impact assessment based on industry and company size
   */
  private static generateImpactAssessment(
    formData: BriefingFormData,
    serviceConfig: ServiceConfiguration
  ): string {
    const industry = formData.companyInfo.industry
    const size = formData.companyInfo.employeeCount
    const serviceName = serviceConfig.displayName

    const industryImpacts: Record<string, string> = {
      'technology': `In the technology sector, ${serviceName.toLowerCase()} can significantly accelerate product development and improve scalability.`,
      'healthcare': `For healthcare organizations, ${serviceName.toLowerCase()} can enhance patient care while ensuring compliance with regulatory requirements.`,
      'finance': `In financial services, ${serviceName.toLowerCase()} can improve risk management, compliance, and customer experience while maintaining security.`,
      'retail': `For retail businesses, ${serviceName.toLowerCase()} can optimize inventory management, enhance customer experience, and increase operational efficiency.`,
      'manufacturing': `In manufacturing, ${serviceName.toLowerCase()} can streamline production processes, reduce costs, and improve quality control.`,
      'education': `For educational institutions, ${serviceName.toLowerCase()} can enhance learning experiences and administrative efficiency.`,
      'real-estate': `In real estate, ${serviceName.toLowerCase()} can automate property management and improve client interactions.`,
      'logistics': `For logistics companies, ${serviceName.toLowerCase()} can optimize supply chain operations and reduce delivery times.`,
      'energy': `In the energy sector, ${serviceName.toLowerCase()} can improve operational efficiency and predictive maintenance.`,
      'media': `For media companies, ${serviceName.toLowerCase()} can enhance content creation and audience engagement.`
    }

    const sizeImpacts: Record<string, string> = {
      '1-10': 'As a startup, implementing this solution can provide competitive advantages and scalable foundations for growth.',
      '11-50': 'For a small business, this solution can automate key processes and compete more effectively with larger companies.',
      '51-200': 'As a growing company, this solution can scale with your business and optimize operations across departments.',
      '201-1000': 'For a mid-size company, this solution can integrate across multiple departments and improve enterprise-wide efficiency.',
      '1001-5000': 'As a large organization, this solution can provide enterprise-grade capabilities and comprehensive optimization.',
      '5000+': 'For an enterprise organization, this solution can transform operations at scale and provide significant competitive advantages.'
    }

    const industryImpact = industryImpacts[industry] || `${serviceName} can provide significant benefits for your industry.`
    const sizeImpact = sizeImpacts[size] || 'This solution can be tailored to your company size and needs.'

    return `${industryImpact} ${sizeImpact}`
  }

  /**
   * Generate solution recommendations
   */
  private static generateSolutionRecommendations(
    formData: BriefingFormData,
    serviceType: ServiceType,
    serviceConfig: ServiceConfiguration
  ) {
    const primarySolutions = this.generatePrimarySolutions(formData, serviceType, serviceConfig)
    const implementationApproach = this.generateImplementationApproach(formData, serviceConfig)
    const expectedBenefits = this.generateExpectedBenefits(formData, serviceConfig)

    return {
      primarySolutions,
      implementationApproach,
      estimatedTimeline: formData.solutionNeeds.timeline,
      expectedBenefits
    }
  }

  /**
   * Generate primary solution recommendations
   */
  private static generatePrimarySolutions(
    formData: BriefingFormData,
    serviceType: ServiceType,
    serviceConfig: ServiceConfiguration
  ): string[] {
    const baseSolutions = [
      `Custom ${serviceConfig.displayName} Implementation`,
      'Integration with Existing Systems',
      'Team Training and Change Management'
    ]

    // Add service-specific solutions
    const serviceSpecificSolutions = this.getServiceSpecificSolutions(serviceType, formData)
    
    return [...baseSolutions, ...serviceSpecificSolutions]
  }

  /**
   * Get service-specific solution recommendations
   */
  private static getServiceSpecificSolutions(serviceType: ServiceType, formData: BriefingFormData): string[] {
    const solutions: Record<ServiceType, string[]> = {
      'ai-automations': [
        'Process Automation Framework',
        'Workflow Optimization Tools',
        'Automated Reporting Systems'
      ],
      'ai-data-analysis': [
        'Advanced Analytics Platform',
        'Predictive Modeling Solutions',
        'Real-time Data Dashboards'
      ],
      'ai-conversational-agents': [
        'Intelligent Chatbot Development',
        'Natural Language Processing Integration',
        'Multi-channel Communication Setup'
      ],
      'ai-agents': [
        'Autonomous Agent Framework',
        'Task Automation Systems',
        'Intelligent Decision Making Tools'
      ],
      'ai-operations-optimizations': [
        'Operations Intelligence Platform',
        'Performance Monitoring Systems',
        'Resource Optimization Tools'
      ],
      'web3-solutions': [
        'Blockchain Integration Platform',
        'Smart Contract Development',
        'Decentralized Application Framework'
      ]
    }

    return solutions[serviceType] || []
  }

  /**
   * Generate implementation approach based on timeline and company context
   */
  private static generateImplementationApproach(
    formData: BriefingFormData,
    serviceConfig: ServiceConfiguration
  ): string {
    const timeline = formData.solutionNeeds.timeline
    const size = formData.companyInfo.employeeCount
    const hasExperience = formData.currentUsage.previousAttempts === 'yes'

    const approaches: Record<string, string> = {
      'immediate': 'Rapid deployment approach with quick wins and immediate value delivery, focusing on high-impact, low-complexity implementations first.',
      '1-3-months': 'Accelerated implementation with pilot program to validate approach, followed by phased rollout across key departments.',
      '3-6-months': 'Comprehensive phased implementation with thorough testing, training, and gradual expansion across the organization.',
      '6-12-months': 'Strategic transformation approach with extensive change management, comprehensive training, and systematic rollout.',
      'over-12-months': 'Long-term strategic roadmap with milestone-based delivery, continuous optimization, and scalable architecture.',
      'exploring': 'Discovery and proof-of-concept phase to validate technical feasibility and business value before full implementation.'
    }

    let baseApproach = approaches[timeline] || approaches['3-6-months']

    // Modify based on company size
    if (['1-10', '11-50'].includes(size)) {
      baseApproach += ' We\'ll focus on lean implementation with minimal disruption to daily operations.'
    } else if (['1001-5000', '5000+'].includes(size)) {
      baseApproach += ' We\'ll implement enterprise-grade governance and extensive stakeholder management.'
    }

    // Modify based on previous experience
    if (hasExperience) {
      baseApproach += ' We\'ll leverage lessons learned from your previous implementations to avoid common pitfalls.'
    }

    return baseApproach
  }

  /**
   * Generate expected benefits based on selected outcomes and service type
   */
  private static generateExpectedBenefits(
    formData: BriefingFormData,
    serviceConfig: ServiceConfiguration
  ): string[] {
    const selectedOutcomes = formData.solutionNeeds.outcomes.map(o => o.outcome)
    const baseBenefits = [
      'Improved operational efficiency',
      'Reduced manual workload',
      'Enhanced decision-making capabilities',
      'Scalable solution architecture'
    ]

    // Add outcome-specific benefits
    const outcomeBenefits = selectedOutcomes.slice(0, 3) // Top 3 outcomes

    // Add service-specific benefits
    const serviceSpecificBenefits = serviceConfig.successCriteria.slice(0, 2)

    return [...baseBenefits, ...outcomeBenefits, ...serviceSpecificBenefits]
  }

  /**
   * Generate next steps section
   */
  private static generateNextSteps(
    formData: BriefingFormData,
    serviceType: ServiceType,
    serviceConfig: ServiceConfiguration
  ) {
    const meetingType = this.determineMeetingType(formData)
    const preparationItems = this.generatePreparationItems(formData, serviceConfig)
    const discussionTopics = this.generateDiscussionTopics(formData, serviceType, serviceConfig)

    return {
      meetingType,
      preparationItems,
      discussionTopics
    }
  }

  /**
   * Determine appropriate meeting type based on complexity
   */
  private static determineMeetingType(formData: BriefingFormData): string {
    const challengeCount = formData.solutionNeeds.challenges.length
    const isComplex = challengeCount >= 4 || 
                     ['5000+', '1001-5000'].includes(formData.companyInfo.employeeCount) ||
                     formData.solutionNeeds.timeline === 'immediate'

    return isComplex ? '60-minute Strategic Consultation' : '45-minute Discovery Session'
  }

  /**
   * Generate preparation items for the consultation
   */
  private static generatePreparationItems(
    formData: BriefingFormData,
    serviceConfig: ServiceConfiguration
  ): string[] {
    const baseItems = [
      'Current process documentation',
      'Key stakeholder availability',
      'Budget and timeline expectations'
    ]

    const serviceSpecificItems: Record<string, string[]> = {
      'ai-automations': ['Existing automation tools inventory', 'Process workflow diagrams'],
      'ai-data-analysis': ['Current data sources overview', 'Existing analytics tools'],
      'ai-conversational-agents': ['Customer interaction data', 'Current communication channels'],
      'ai-agents': ['Task automation requirements', 'Decision-making processes'],
      'ai-operations-optimizations': ['Operational metrics and KPIs', 'Current optimization tools'],
      'web3-solutions': ['Blockchain requirements', 'Security and compliance needs']
    }

    const serviceItems = serviceSpecificItems[formData.metadata.serviceType as ServiceType] || []
    
    return [...baseItems, ...serviceItems]
  }

  /**
   * Generate discussion topics for the consultation
   */
  private static generateDiscussionTopics(
    formData: BriefingFormData,
    serviceType: ServiceType,
    serviceConfig: ServiceConfiguration
  ): string[] {
    const baseTopics = [
      'Technical requirements and architecture',
      'Implementation timeline and milestones',
      'Success metrics and KPIs',
      'Team training and change management'
    ]

    const serviceSpecificTopics: Record<ServiceType, string[]> = {
      'ai-automations': ['Process automation opportunities', 'Integration with existing workflows'],
      'ai-data-analysis': ['Data pipeline architecture', 'Analytics and reporting requirements'],
      'ai-conversational-agents': ['Conversation design and user experience', 'Multi-channel integration'],
      'ai-agents': ['Agent behavior and decision logic', 'Task delegation and monitoring'],
      'ai-operations-optimizations': ['Performance optimization strategies', 'Resource allocation'],
      'web3-solutions': ['Blockchain platform selection', 'Smart contract requirements']
    }

    const serviceTopics = serviceSpecificTopics[serviceType] || []
    
    return [...baseTopics, ...serviceTopics]
  }

  /**
   * Generate personalized insights based on form data
   */
  static generatePersonalizedInsights(
    formData: BriefingFormData,
    serviceType: ServiceType,
    serviceConfig: ServiceConfiguration
  ): InsightTemplate[] {
    const insights: InsightTemplate[] = []

    // Industry-specific insights
    const industryInsight = this.generateIndustryInsight(formData, serviceConfig)
    if (industryInsight) {
      insights.push(industryInsight)
    }

    // Company size insights
    const sizeInsight = this.generateCompanySizeInsight(formData, serviceConfig)
    if (sizeInsight) {
      insights.push(sizeInsight)
    }

    // Technology stack insights
    const techInsight = this.generateTechStackInsight(formData, serviceConfig)
    if (techInsight) {
      insights.push(techInsight)
    }

    // Timeline-specific insights
    const timelineInsight = this.generateTimelineInsight(formData, serviceConfig)
    if (timelineInsight) {
      insights.push(timelineInsight)
    }

    return insights
  }

  /**
   * Generate industry-specific insight
   */
  private static generateIndustryInsight(
    formData: BriefingFormData,
    serviceConfig: ServiceConfiguration
  ): InsightTemplate | null {
    const industry = formData.companyInfo.industry
    const serviceName = serviceConfig.displayName

    const industryInsights: Record<string, string> = {
      'technology': `Tech companies using ${serviceName.toLowerCase()} typically see 40% faster development cycles and improved scalability.`,
      'healthcare': `Healthcare organizations benefit from ${serviceName.toLowerCase()} through improved patient outcomes and regulatory compliance.`,
      'finance': `Financial services leverage ${serviceName.toLowerCase()} for enhanced risk management and customer experience.`,
      'retail': `Retail businesses using ${serviceName.toLowerCase()} often achieve 25% improvement in inventory optimization.`,
      'manufacturing': `Manufacturing companies see significant ROI through ${serviceName.toLowerCase()} in production optimization.`
    }

    const content = industryInsights[industry]
    if (!content) return null

    return {
      title: `${this.getIndustryLabel(industry)} Industry Advantage`,
      content,
      type: 'recommendation'
    }
  }

  /**
   * Generate company size insight
   */
  private static generateCompanySizeInsight(
    formData: BriefingFormData,
    serviceConfig: ServiceConfiguration
  ): InsightTemplate | null {
    const size = formData.companyInfo.employeeCount
    const serviceName = serviceConfig.displayName

    const sizeInsights: Record<string, string> = {
      '1-10': `Startups implementing ${serviceName.toLowerCase()} can achieve enterprise-level capabilities while maintaining agility.`,
      '11-50': `Small businesses benefit from ${serviceName.toLowerCase()} by automating key processes and competing with larger companies.`,
      '51-200': `Growing companies use ${serviceName.toLowerCase()} to scale operations efficiently across departments.`,
      '201-1000': `Mid-size companies leverage ${serviceName.toLowerCase()} for enterprise-wide optimization and integration.`,
      '1001-5000': `Large organizations achieve significant cost savings and efficiency gains with ${serviceName.toLowerCase()}.`,
      '5000+': `Enterprise companies transform operations at scale using ${serviceName.toLowerCase()} solutions.`
    }

    const content = sizeInsights[size]
    if (!content) return null

    return {
      title: 'Company Scale Optimization',
      content,
      type: 'benefit'
    }
  }

  /**
   * Generate technology stack insight
   */
  private static generateTechStackInsight(
    formData: BriefingFormData,
    serviceConfig: ServiceConfiguration
  ): InsightTemplate | null {
    const techStack = formData.companyInfo.techStack
    const serviceName = serviceConfig.displayName

    if (techStack.length === 0) return null

    let content = ''
    
    if (techStack.includes('aws') || techStack.includes('azure') || techStack.includes('gcp')) {
      content = `Your cloud infrastructure provides an excellent foundation for ${serviceName.toLowerCase()} implementation with scalable, secure deployment options.`
    } else if (techStack.includes('salesforce') || techStack.includes('hubspot')) {
      content = `Your existing CRM systems can be seamlessly integrated with ${serviceName.toLowerCase()} to enhance customer relationship management.`
    } else if (techStack.includes('microsoft-365') || techStack.includes('google-workspace')) {
      content = `Your productivity suite integration enables smooth ${serviceName.toLowerCase()} adoption across your organization.`
    } else {
      content = `Your current technology stack provides good integration opportunities for ${serviceName.toLowerCase()} implementation.`
    }

    return {
      title: 'Technology Integration Advantage',
      content,
      type: 'recommendation'
    }
  }

  /**
   * Generate timeline-specific insight
   */
  private static generateTimelineInsight(
    formData: BriefingFormData,
    serviceConfig: ServiceConfiguration
  ): InsightTemplate | null {
    const timeline = formData.solutionNeeds.timeline
    const serviceName = serviceConfig.displayName

    const timelineInsights: Record<string, string> = {
      'immediate': `With immediate implementation needs, we recommend a rapid deployment approach focusing on quick wins and immediate value from ${serviceName.toLowerCase()}.`,
      '1-3-months': `Your 1-3 month timeline allows for a balanced approach with pilot testing and phased ${serviceName.toLowerCase()} rollout.`,
      '3-6-months': `A 3-6 month timeline enables comprehensive ${serviceName.toLowerCase()} implementation with thorough testing and training.`,
      '6-12-months': `Your extended timeline allows for strategic ${serviceName.toLowerCase()} transformation with extensive change management.`,
      'over-12-months': `Long-term planning enables a comprehensive ${serviceName.toLowerCase()} roadmap with continuous optimization.`,
      'exploring': `The exploration phase allows for thorough ${serviceName.toLowerCase()} evaluation and proof-of-concept development.`
    }

    const content = timelineInsights[timeline]
    if (!content) return null

    return {
      title: 'Timeline Optimization Strategy',
      content,
      type: 'timeline'
    }
  }

  /**
   * Helper method to get industry label
   */
  private static getIndustryLabel(industry: string): string {
    const labels: Record<string, string> = {
      'technology': 'Technology',
      'healthcare': 'Healthcare',
      'finance': 'Financial Services',
      'retail': 'Retail',
      'manufacturing': 'Manufacturing',
      'education': 'Education',
      'real-estate': 'Real Estate',
      'logistics': 'Logistics',
      'energy': 'Energy',
      'media': 'Media'
    }
    return labels[industry] || 'Industry'
  }
}