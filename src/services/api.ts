import type { 
  LoginCredentials, 
  SignUpData, 
  AuthResponse, 
  ApiResponse, 
  ScheduleCallRequest 
} from '@/types'

export class ApiService {
  private baseUrl = '/api' // Will be configured for actual backend later

  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    throw new Error('Backend not implemented - Login functionality will be available once backend is connected')
  }

  async signUp(data: SignUpData): Promise<ApiResponse<AuthResponse>> {
    throw new Error('Backend not implemented - Sign up functionality will be available once backend is connected')
  }

  async scheduleCall(request: ScheduleCallRequest): Promise<ApiResponse<void>> {
    throw new Error('Backend not implemented - Schedule call functionality will be available once backend is connected')
  }

  async logout(): Promise<ApiResponse<void>> {
    throw new Error('Backend not implemented - Logout functionality will be available once backend is connected')
  }

  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const data = await response.json()
    
    if (!response.ok) {
      throw {
        success: false,
        error: data.error || 'An error occurred',
        message: data.message || 'Request failed',
        statusCode: response.status
      }
    }

    return data
  }
}

export const apiService = new ApiService()