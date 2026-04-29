import { computed, ref } from 'vue'
import { 
  getServiceConfiguration, 
  getAllServiceTypes, 
  getServiceDisplayName,
  getServiceColor,
  getServiceIcon
} from '@/services/serviceConfigurations'
import type { ServiceType, ServiceConfiguration } from '@/types/briefing'

export function useServiceConfiguration(serviceType?: ServiceType) {
  const currentServiceType = ref<ServiceType | undefined>(serviceType)

  // Computed properties
  const configuration = computed((): ServiceConfiguration | undefined => {
    return currentServiceType.value ? getServiceConfiguration(currentServiceType.value) : undefined
  })

  const displayName = computed((): string => {
    return currentServiceType.value ? getServiceDisplayName(currentServiceType.value) : ''
  })

  const color = computed((): string => {
    return currentServiceType.value ? getServiceColor(currentServiceType.value) : '#667eea'
  })

  const icon = computed((): string => {
    return currentServiceType.value ? getServiceIcon(currentServiceType.value) : '🤖'
  })

  const challenges = computed(() => {
    return configuration.value?.challenges || []
  })

  const outcomes = computed(() => {
    return configuration.value?.outcomes || []
  })

  const questions = computed(() => {
    return configuration.value?.questions || []
  })

  const insights = computed(() => {
    return configuration.value?.insights || []
  })

  const successCriteria = computed(() => {
    return configuration.value?.successCriteria || []
  })

  // Methods
  const setServiceType = (newServiceType: ServiceType) => {
    currentServiceType.value = newServiceType
  }

  const getChallengeById = (challengeId: string) => {
    return challenges.value.find(challenge => challenge.id === challengeId)
  }

  const getOutcomeById = (outcomeId: string) => {
    return outcomes.value.find(outcome => outcome.id === outcomeId)
  }

  const getQuestionById = (questionId: string) => {
    return questions.value.find(question => question.id === questionId)
  }

  const getInsightsByType = (type: 'recommendation' | 'timeline' | 'benefit' | 'next-step') => {
    return insights.value.filter(insight => insight.type === type)
  }

  const getAllServiceConfigurations = () => {
    const allTypes = getAllServiceTypes()
    return allTypes.map(type => getServiceConfiguration(type))
  }

  const isValidServiceType = (type: string): type is ServiceType => {
    return getAllServiceTypes().includes(type as ServiceType)
  }

  // Generate service-specific content
  const generateServiceSpecificContent = (templateContent: string, formData?: any) => {
    if (!configuration.value || !formData) return templateContent

    // Replace placeholders with actual data
    let content = templateContent
    
    // Replace service name
    content = content.replace(/\{serviceName\}/g, displayName.value)
    
    // Replace company name if available
    if (formData.personalInfo?.company) {
      content = content.replace(/\{companyName\}/g, formData.personalInfo.company)
    }
    
    // Replace industry if available
    if (formData.companyInfo?.industry) {
      content = content.replace(/\{industry\}/g, formData.companyInfo.industry)
    }

    return content
  }

  return {
    // State
    currentServiceType,
    
    // Computed
    configuration,
    displayName,
    color,
    icon,
    challenges,
    outcomes,
    questions,
    insights,
    successCriteria,
    
    // Methods
    setServiceType,
    getChallengeById,
    getOutcomeById,
    getQuestionById,
    getInsightsByType,
    getAllServiceConfigurations,
    isValidServiceType,
    generateServiceSpecificContent
  }
}