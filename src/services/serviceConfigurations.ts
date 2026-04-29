import type { ServiceConfiguration, ServiceType } from '@/types/briefing'

// AI Automations Configuration
const aiAutomationsConfig: ServiceConfiguration = {
  id: 'ai-automations',
  name: 'AI Automations',
  displayName: 'AI Automations',
  color: '#f59e0b',
  icon: '🤖',
  challenges: [
    {
      id: 'manual-processes',
      label: 'Too many manual processes',
      description: 'Repetitive tasks consuming valuable time and resources'
    },
    {
      id: 'human-errors',
      label: 'Human errors in workflows',
      description: 'Inconsistencies and mistakes in manual processes'
    },
    {
      id: 'slow-processing',
      label: 'Slow processing times',
      description: 'Bottlenecks in current workflow execution'
    },
    {
      id: 'compliance-tracking',
      label: 'Compliance tracking difficulties',
      description: 'Challenges maintaining regulatory compliance'
    },
    {
      id: 'resource-allocation',
      label: 'Inefficient resource allocation',
      description: 'Poor distribution of human resources across tasks'
    }
  ],
  outcomes: [
    {
      id: 'reduce-processing-time',
      label: 'Reduce processing time by 70%+',
      description: 'Significantly faster task completion'
    },
    {
      id: 'eliminate-errors',
      label: 'Eliminate human errors',
      description: 'Consistent, accurate process execution'
    },
    {
      id: 'improve-compliance',
      label: 'Improve compliance tracking',
      description: 'Automated compliance monitoring and reporting'
    },
    {
      id: 'free-resources',
      label: 'Free up human resources',
      description: 'Redirect staff to higher-value activities'
    },
    {
      id: 'scale-operations',
      label: 'Scale operations efficiently',
      description: 'Handle increased volume without proportional staff increase'
    }
  ],
  questions: [
    {
      id: 'current-processes',
      type: 'textarea',
      label: 'Describe your most time-consuming manual processes',
      placeholder: 'e.g., Data entry, document processing, approval workflows...'
    },
    {
      id: 'process-volume',
      type: 'select',
      label: 'How many transactions/processes do you handle monthly?',
      options: [
        { value: 'under-100', label: 'Under 100' },
        { value: '100-1000', label: '100 - 1,000' },
        { value: '1000-10000', label: '1,000 - 10,000' },
        { value: 'over-10000', label: 'Over 10,000' }
      ]
    },
    {
      id: 'integration-systems',
      type: 'textarea',
      label: 'What systems need to be integrated?',
      placeholder: 'e.g., CRM, ERP, databases, APIs...'
    }
  ],
  insights: [
    {
      title: 'Automation Potential',
      content: 'Based on your processes, we can automate 60-80% of repetitive tasks',
      type: 'recommendation'
    },
    {
      title: 'Implementation Timeline',
      content: 'Typical automation projects complete in 8-12 weeks',
      type: 'timeline'
    },
    {
      title: 'Expected ROI',
      content: 'Most clients see 300-500% ROI within the first year',
      type: 'benefit'
    }
  ],
  successCriteria: [
    'Process efficiency gains of 70%+',
    'Error reduction of 95%+',
    'Cost reduction of 40-60%',
    'Compliance adherence of 99%+',
    'Staff satisfaction improvement'
  ]
}

// AI Data Analysis Configuration
const aiDataAnalysisConfig: ServiceConfiguration = {
  id: 'ai-data-analysis',
  name: 'AI Data Analysis',
  displayName: 'AI Data Analysis',
  color: '#8b5cf6',
  icon: '📊',
  challenges: [
    {
      id: 'data-silos',
      label: 'Data scattered across systems',
      description: 'Information trapped in different platforms'
    },
    {
      id: 'manual-reporting',
      label: 'Manual reporting processes',
      description: 'Time-consuming report generation'
    },
    {
      id: 'delayed-insights',
      label: 'Delayed business insights',
      description: 'Slow decision-making due to data lag'
    },
    {
      id: 'data-quality',
      label: 'Poor data quality',
      description: 'Inconsistent or unreliable data sources'
    },
    {
      id: 'limited-analytics',
      label: 'Limited analytical capabilities',
      description: 'Basic reporting without predictive insights'
    }
  ],
  outcomes: [
    {
      id: 'real-time-insights',
      label: 'Real-time business insights',
      description: 'Instant access to critical business metrics'
    },
    {
      id: 'predictive-analytics',
      label: 'Predictive analytics capabilities',
      description: 'Forecast trends and anticipate issues'
    },
    {
      id: 'automated-reporting',
      label: 'Automated reporting',
      description: 'Self-generating reports and dashboards'
    },
    {
      id: 'data-driven-decisions',
      label: 'Data-driven decision making',
      description: 'Evidence-based strategic choices'
    },
    {
      id: 'competitive-advantage',
      label: 'Competitive market advantage',
      description: 'Superior market intelligence and positioning'
    }
  ],
  questions: [
    {
      id: 'data-sources',
      type: 'textarea',
      label: 'What are your primary data sources?',
      placeholder: 'e.g., CRM, sales data, customer interactions, financial systems...'
    },
    {
      id: 'data-volume',
      type: 'select',
      label: 'What is your approximate data volume?',
      options: [
        { value: 'small', label: 'Small (< 1GB)' },
        { value: 'medium', label: 'Medium (1GB - 1TB)' },
        { value: 'large', label: 'Large (1TB - 10TB)' },
        { value: 'enterprise', label: 'Enterprise (> 10TB)' }
      ]
    },
    {
      id: 'analytics-goals',
      type: 'textarea',
      label: 'What insights are you looking to gain?',
      placeholder: 'e.g., Customer behavior patterns, sales forecasting, operational efficiency...'
    }
  ],
  insights: [
    {
      title: 'Analytics Strategy',
      content: 'We can implement a comprehensive analytics pipeline for your data sources',
      type: 'recommendation'
    },
    {
      title: 'Implementation Approach',
      content: 'Phased rollout starting with highest-impact use cases',
      type: 'timeline'
    },
    {
      title: 'Business Impact',
      content: 'Expect 25-40% improvement in decision-making speed and accuracy',
      type: 'benefit'
    }
  ],
  successCriteria: [
    'Decision-making speed improvement of 50%+',
    'Data accuracy improvement to 95%+',
    'Reporting time reduction of 80%+',
    'Predictive model accuracy of 85%+',
    'User adoption rate of 90%+'
  ]
}

// AI Conversational Agents Configuration
const aiConversationalAgentsConfig: ServiceConfiguration = {
  id: 'ai-conversational-agents',
  name: 'AI Conversational Agents',
  displayName: 'AI Conversational Agents',
  color: '#10b981',
  icon: '💬',
  challenges: [
    {
      id: 'high-support-volume',
      label: 'High customer support volume',
      description: 'Overwhelming number of customer inquiries'
    },
    {
      id: 'response-delays',
      label: 'Slow response times',
      description: 'Customers waiting too long for assistance'
    },
    {
      id: 'repetitive-queries',
      label: 'Repetitive customer queries',
      description: 'Same questions asked repeatedly'
    },
    {
      id: 'inconsistent-responses',
      label: 'Inconsistent responses',
      description: 'Varying quality of customer service'
    },
    {
      id: 'after-hours-support',
      label: 'Limited after-hours support',
      description: 'No coverage outside business hours'
    }
  ],
  outcomes: [
    {
      id: 'instant-responses',
      label: '24/7 instant responses',
      description: 'Immediate customer assistance anytime'
    },
    {
      id: 'consistent-service',
      label: 'Consistent service quality',
      description: 'Standardized, high-quality interactions'
    },
    {
      id: 'cost-reduction',
      label: 'Support cost reduction',
      description: 'Lower operational costs for customer service'
    },
    {
      id: 'improved-satisfaction',
      label: 'Improved customer satisfaction',
      description: 'Higher CSAT and NPS scores'
    },
    {
      id: 'scalable-support',
      label: 'Infinitely scalable support',
      description: 'Handle unlimited concurrent conversations'
    }
  ],
  questions: [
    {
      id: 'interaction-channels',
      type: 'multiselect',
      label: 'Which channels do customers use to contact you?',
      options: [
        { value: 'website-chat', label: 'Website Chat' },
        { value: 'email', label: 'Email' },
        { value: 'phone', label: 'Phone' },
        { value: 'social-media', label: 'Social Media' },
        { value: 'mobile-app', label: 'Mobile App' }
      ]
    },
    {
      id: 'query-types',
      type: 'textarea',
      label: 'What are the most common customer queries?',
      placeholder: 'e.g., Product information, billing questions, technical support...'
    },
    {
      id: 'current-tools',
      type: 'textarea',
      label: 'What customer service tools do you currently use?',
      placeholder: 'e.g., Zendesk, Intercom, Salesforce Service Cloud...'
    }
  ],
  insights: [
    {
      title: 'Automation Opportunity',
      content: 'We can automate 70-80% of your customer interactions',
      type: 'recommendation'
    },
    {
      title: 'Deployment Timeline',
      content: 'Conversational AI can be deployed in 4-6 weeks',
      type: 'timeline'
    },
    {
      title: 'Cost Savings',
      content: 'Typical cost reduction of 60-70% in customer support',
      type: 'benefit'
    }
  ],
  successCriteria: [
    'Response time under 5 seconds',
    'Query resolution rate of 80%+',
    'Customer satisfaction score of 4.5+/5',
    'Cost per interaction reduction of 60%+',
    'Availability of 99.9%+'
  ]
}

// AI Agents Configuration
const aiAgentsConfig: ServiceConfiguration = {
  id: 'ai-agents',
  name: 'AI Agents',
  displayName: 'AI Agents',
  color: '#3b82f6',
  icon: '🧠',
  challenges: [
    {
      id: 'complex-decisions',
      label: 'Complex decision-making processes',
      description: 'Multi-step decisions requiring expertise'
    },
    {
      id: 'knowledge-bottlenecks',
      label: 'Knowledge bottlenecks',
      description: 'Dependence on specific expert knowledge'
    },
    {
      id: 'inconsistent-decisions',
      label: 'Inconsistent decision quality',
      description: 'Varying outcomes from different decision makers'
    },
    {
      id: 'slow-processing',
      label: 'Slow decision processing',
      description: 'Delays in critical business decisions'
    },
    {
      id: 'limited-availability',
      label: 'Limited expert availability',
      description: 'Key decision makers not always accessible'
    }
  ],
  outcomes: [
    {
      id: 'autonomous-decisions',
      label: 'Autonomous decision making',
      description: 'AI agents making complex decisions independently'
    },
    {
      id: 'consistent-quality',
      label: 'Consistent decision quality',
      description: 'Standardized, high-quality decision outcomes'
    },
    {
      id: 'faster-processing',
      label: 'Faster decision processing',
      description: 'Instant analysis and decision making'
    },
    {
      id: 'scalable-expertise',
      label: 'Scalable expertise',
      description: 'Expert-level decisions at any scale'
    },
    {
      id: 'continuous-learning',
      label: 'Continuous improvement',
      description: 'Agents that learn and improve over time'
    }
  ],
  questions: [
    {
      id: 'decision-types',
      type: 'textarea',
      label: 'What types of decisions need automation?',
      placeholder: 'e.g., Loan approvals, resource allocation, risk assessment...'
    },
    {
      id: 'decision-complexity',
      type: 'select',
      label: 'How complex are these decisions?',
      options: [
        { value: 'simple', label: 'Simple (rule-based)' },
        { value: 'moderate', label: 'Moderate (multiple factors)' },
        { value: 'complex', label: 'Complex (expert judgment required)' },
        { value: 'very-complex', label: 'Very Complex (multi-domain expertise)' }
      ]
    },
    {
      id: 'oversight-requirements',
      type: 'select',
      label: 'What level of human oversight is required?',
      options: [
        { value: 'full-autonomy', label: 'Full Autonomy' },
        { value: 'human-in-loop', label: 'Human in the Loop' },
        { value: 'human-approval', label: 'Human Approval Required' },
        { value: 'advisory-only', label: 'Advisory Only' }
      ]
    }
  ],
  insights: [
    {
      title: 'Agent Architecture',
      content: 'We can design intelligent agents tailored to your decision processes',
      type: 'recommendation'
    },
    {
      title: 'Development Timeline',
      content: 'AI agents typically require 12-16 weeks for development and training',
      type: 'timeline'
    },
    {
      title: 'Performance Gains',
      content: 'Expect 90%+ consistency and 10x faster decision processing',
      type: 'benefit'
    }
  ],
  successCriteria: [
    'Decision accuracy of 95%+',
    'Processing speed improvement of 1000%+',
    'Consistency score of 98%+',
    'Autonomous operation rate of 80%+',
    'Continuous learning improvement rate'
  ]
}

// AI Operations Optimizations Configuration
const aiOperationsOptimizationsConfig: ServiceConfiguration = {
  id: 'ai-operations-optimizations',
  name: 'AI Operations Optimizations',
  displayName: 'AI Operations Optimizations',
  color: '#ef4444',
  icon: '⚙️',
  challenges: [
    {
      id: 'operational-inefficiencies',
      label: 'Operational inefficiencies',
      description: 'Suboptimal resource utilization and workflows'
    },
    {
      id: 'high-operational-costs',
      label: 'High operational costs',
      description: 'Excessive spending on operations and maintenance'
    },
    {
      id: 'poor-visibility',
      label: 'Poor operational visibility',
      description: 'Limited insight into operational performance'
    },
    {
      id: 'reactive-maintenance',
      label: 'Reactive maintenance approach',
      description: 'Fixing problems after they occur'
    },
    {
      id: 'resource-waste',
      label: 'Resource waste',
      description: 'Underutilized assets and overstaffing'
    }
  ],
  outcomes: [
    {
      id: 'cost-optimization',
      label: 'Significant cost reduction',
      description: '30-50% reduction in operational costs'
    },
    {
      id: 'predictive-maintenance',
      label: 'Predictive maintenance',
      description: 'Prevent issues before they occur'
    },
    {
      id: 'resource-optimization',
      label: 'Optimal resource allocation',
      description: 'Maximum efficiency from available resources'
    },
    {
      id: 'performance-monitoring',
      label: 'Real-time performance monitoring',
      description: 'Continuous operational visibility and control'
    },
    {
      id: 'automated-optimization',
      label: 'Automated optimization',
      description: 'Self-optimizing operational systems'
    }
  ],
  questions: [
    {
      id: 'operational-areas',
      type: 'multiselect',
      label: 'Which operational areas need optimization?',
      options: [
        { value: 'supply-chain', label: 'Supply Chain' },
        { value: 'inventory', label: 'Inventory Management' },
        { value: 'workforce', label: 'Workforce Planning' },
        { value: 'maintenance', label: 'Equipment Maintenance' },
        { value: 'quality-control', label: 'Quality Control' },
        { value: 'logistics', label: 'Logistics & Distribution' }
      ]
    },
    {
      id: 'current-kpis',
      type: 'textarea',
      label: 'What are your key operational KPIs?',
      placeholder: 'e.g., OEE, cost per unit, delivery time, quality metrics...'
    },
    {
      id: 'optimization-goals',
      type: 'textarea',
      label: 'What are your primary optimization goals?',
      placeholder: 'e.g., Reduce costs, improve efficiency, increase throughput...'
    }
  ],
  insights: [
    {
      title: 'Optimization Strategy',
      content: 'We can implement AI-driven optimization across your operational areas',
      type: 'recommendation'
    },
    {
      title: 'Implementation Phases',
      content: 'Optimization projects typically roll out in 3-4 phases over 6 months',
      type: 'timeline'
    },
    {
      title: 'Expected Improvements',
      content: 'Typical improvements: 30-50% cost reduction, 25% efficiency gain',
      type: 'benefit'
    }
  ],
  successCriteria: [
    'Operational cost reduction of 30%+',
    'Efficiency improvement of 25%+',
    'Downtime reduction of 60%+',
    'Resource utilization improvement to 85%+',
    'ROI achievement within 12 months'
  ]
}

// Web3 Solutions Configuration
const web3SolutionsConfig: ServiceConfiguration = {
  id: 'web3-solutions',
  name: 'Web3 Solutions',
  displayName: 'Web3 Solutions',
  color: '#6366f1',
  icon: '🔗',
  challenges: [
    {
      id: 'centralized-systems',
      label: 'Over-reliance on centralized systems',
      description: 'Single points of failure and control'
    },
    {
      id: 'trust-issues',
      label: 'Trust and transparency issues',
      description: 'Lack of verifiable, transparent processes'
    },
    {
      id: 'intermediary-costs',
      label: 'High intermediary costs',
      description: 'Expensive third-party service providers'
    },
    {
      id: 'data-ownership',
      label: 'Limited data ownership',
      description: 'Users lack control over their data'
    },
    {
      id: 'cross-border-friction',
      label: 'Cross-border transaction friction',
      description: 'Complex international payment and verification processes'
    }
  ],
  outcomes: [
    {
      id: 'decentralized-architecture',
      label: 'Decentralized architecture',
      description: 'Resilient, distributed system design'
    },
    {
      id: 'transparent-operations',
      label: 'Transparent operations',
      description: 'Verifiable, auditable business processes'
    },
    {
      id: 'reduced-intermediaries',
      label: 'Reduced intermediary costs',
      description: 'Direct peer-to-peer transactions'
    },
    {
      id: 'user-data-control',
      label: 'User data ownership',
      description: 'Individuals control their own data'
    },
    {
      id: 'global-accessibility',
      label: 'Global accessibility',
      description: 'Borderless, 24/7 system access'
    }
  ],
  questions: [
    {
      id: 'web3-use-cases',
      type: 'multiselect',
      label: 'Which Web3 use cases interest you?',
      options: [
        { value: 'smart-contracts', label: 'Smart Contracts' },
        { value: 'defi', label: 'Decentralized Finance (DeFi)' },
        { value: 'nft', label: 'NFTs & Digital Assets' },
        { value: 'dao', label: 'Decentralized Governance (DAO)' },
        { value: 'identity', label: 'Decentralized Identity' },
        { value: 'supply-chain', label: 'Supply Chain Transparency' }
      ]
    },
    {
      id: 'blockchain-experience',
      type: 'select',
      label: 'What is your current blockchain experience?',
      options: [
        { value: 'none', label: 'No Experience' },
        { value: 'basic', label: 'Basic Understanding' },
        { value: 'intermediate', label: 'Some Implementation Experience' },
        { value: 'advanced', label: 'Advanced Blockchain Projects' }
      ]
    },
    {
      id: 'integration-requirements',
      type: 'textarea',
      label: 'What systems need blockchain integration?',
      placeholder: 'e.g., Payment systems, identity management, supply chain tracking...'
    }
  ],
  insights: [
    {
      title: 'Web3 Strategy',
      content: 'We can design a comprehensive Web3 transformation roadmap',
      type: 'recommendation'
    },
    {
      title: 'Implementation Approach',
      content: 'Web3 projects typically require 16-24 weeks for full implementation',
      type: 'timeline'
    },
    {
      title: 'Business Benefits',
      content: 'Expect 40-60% cost reduction and improved trust/transparency',
      type: 'benefit'
    }
  ],
  successCriteria: [
    'Transaction cost reduction of 40%+',
    'System uptime of 99.9%+',
    'Security incident reduction of 90%+',
    'User trust score improvement of 50%+',
    'Cross-border transaction speed improvement of 1000%+'
  ]
}

// Export all configurations
export const serviceConfigurations: Record<ServiceType, ServiceConfiguration> = {
  'ai-automations': aiAutomationsConfig,
  'ai-data-analysis': aiDataAnalysisConfig,
  'ai-conversational-agents': aiConversationalAgentsConfig,
  'ai-agents': aiAgentsConfig,
  'ai-operations-optimizations': aiOperationsOptimizationsConfig,
  'web3-solutions': web3SolutionsConfig
}

// Helper functions
export const getServiceConfiguration = (serviceType: ServiceType): ServiceConfiguration => {
  return serviceConfigurations[serviceType]
}

export const getAllServiceTypes = (): ServiceType[] => {
  return Object.keys(serviceConfigurations) as ServiceType[]
}

export const getServiceDisplayName = (serviceType: ServiceType): string => {
  return serviceConfigurations[serviceType]?.displayName || serviceType
}

export const getServiceColor = (serviceType: ServiceType): string => {
  return serviceConfigurations[serviceType]?.color || '#667eea'
}

export const getServiceIcon = (serviceType: ServiceType): string => {
  return serviceConfigurations[serviceType]?.icon || '🤖'
}