import {
  VapiConfig,
  VapiAssistant,
  VapiCall,
  VapiPhoneNumber,
  VapiMetrics,
  VapiAnalytics,
  VapiResponse,
  VapiListResponse,
  VapiError,
  VapiRequestOptions,
  CreateVapiAssistant,
  UpdateVapiAssistant,
  CreateVapiCall,
  CallFilters,
  AssistantFilters,
} from './types';

export class VapiClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(config: VapiConfig) {
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl || 'https://api.vapi.ai';
  }

  private async makeRequest<T>(
    endpoint: string,
    options: VapiRequestOptions = {}
  ): Promise<T> {
    const { method = 'GET', headers = {}, body, params } = options;

    const url = new URL(`${this.baseUrl}${endpoint}`);
    
    // Add query parameters
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, value.toString());
        }
      });
    }

    const config: RequestInit = {
      method,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    if (body && method !== 'GET') {
      config.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url.toString(), config);
      
      if (!response.ok) {
        const errorData = await response.text();
        let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        
        try {
          const parsedError = JSON.parse(errorData);
          errorMessage = parsedError.message || errorMessage;
        } catch {
          // Use default error message if parsing fails
        }

        throw new Error(errorMessage);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Vapi API Error (${method} ${endpoint}):`, error);
      throw error;
    }
  }

  // Assistant Management
  async getAssistants(filters?: AssistantFilters): Promise<VapiListResponse<VapiAssistant>> {
    return this.makeRequest<VapiListResponse<VapiAssistant>>('/assistant', {
      params: filters as Record<string, string | number | boolean>,
    });
  }

  async getAssistant(id: string): Promise<VapiAssistant> {
    return this.makeRequest<VapiAssistant>(`/assistant/${id}`);
  }

  async createAssistant(assistant: CreateVapiAssistant): Promise<VapiAssistant> {
    return this.makeRequest<VapiAssistant>('/assistant', {
      method: 'POST',
      body: assistant,
    });
  }

  async updateAssistant(id: string, updates: UpdateVapiAssistant): Promise<VapiAssistant> {
    return this.makeRequest<VapiAssistant>(`/assistant/${id}`, {
      method: 'PATCH',
      body: updates,
    });
  }

  async deleteAssistant(id: string): Promise<void> {
    return this.makeRequest<void>(`/assistant/${id}`, {
      method: 'DELETE',
    });
  }

  // Call Management
  async getCalls(filters?: CallFilters): Promise<VapiListResponse<VapiCall>> {
    return this.makeRequest<VapiListResponse<VapiCall>>('/call', {
      params: filters as Record<string, string | number | boolean>,
    });
  }

  async getCall(id: string): Promise<VapiCall> {
    return this.makeRequest<VapiCall>(`/call/${id}`);
  }

  async createCall(call: CreateVapiCall): Promise<VapiCall> {
    return this.makeRequest<VapiCall>('/call', {
      method: 'POST',
      body: call,
    });
  }

  async endCall(id: string): Promise<VapiCall> {
    return this.makeRequest<VapiCall>(`/call/${id}/end`, {
      method: 'POST',
    });
  }

  // Phone Number Management
  async getPhoneNumbers(): Promise<VapiListResponse<VapiPhoneNumber>> {
    return this.makeRequest<VapiListResponse<VapiPhoneNumber>>('/phone-number');
  }

  async getPhoneNumber(id: string): Promise<VapiPhoneNumber> {
    return this.makeRequest<VapiPhoneNumber>(`/phone-number/${id}`);
  }

  // Analytics and Metrics
  async getMetrics(timeRange?: { start: string; end: string }): Promise<VapiMetrics> {
    const params = timeRange ? {
      startDate: timeRange.start,
      endDate: timeRange.end,
    } : undefined;

    const calls = await this.getCalls(params);
    
    // Calculate metrics from calls data
    const totalCalls = calls.data?.length || 0;
    const completedCalls = calls.data?.filter(call => call.status === 'ended') || [];
    
    const totalCost = completedCalls.reduce((sum, call) => sum + (call.cost || 0), 0);
    const totalMinutes = completedCalls.reduce((sum, call) => {
      if (call.startedAt && call.endedAt) {
        const duration = (new Date(call.endedAt).getTime() - new Date(call.startedAt).getTime()) / 1000 / 60;
        return sum + duration;
      }
      return sum;
    }, 0);

    const averageCallDuration = totalCalls > 0 ? totalMinutes / totalCalls : 0;
    const averageCost = totalCalls > 0 ? totalCost / totalCalls : 0;
    const successRate = totalCalls > 0 ? (completedCalls.length / totalCalls) * 100 : 0;

    // Calculate time-based metrics
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const callsToday = calls.data?.filter(call => 
      new Date(call.createdAt) >= today
    ).length || 0;

    const costToday = calls.data?.filter(call => 
      new Date(call.createdAt) >= today
    ).reduce((sum, call) => sum + (call.cost || 0), 0) || 0;

    const callsThisWeek = calls.data?.filter(call => 
      new Date(call.createdAt) >= thisWeek
    ).length || 0;

    const costThisWeek = calls.data?.filter(call => 
      new Date(call.createdAt) >= thisWeek
    ).reduce((sum, call) => sum + (call.cost || 0), 0) || 0;

    const callsThisMonth = calls.data?.filter(call => 
      new Date(call.createdAt) >= thisMonth
    ).length || 0;

    const costThisMonth = calls.data?.filter(call => 
      new Date(call.createdAt) >= thisMonth
    ).reduce((sum, call) => sum + (call.cost || 0), 0) || 0;

    return {
      totalCalls,
      totalMinutes,
      totalCost,
      averageCallDuration,
      averageCost,
      successRate,
      callsToday,
      costToday,
      callsThisWeek,
      costThisWeek,
      callsThisMonth,
      costThisMonth,
    };
  }

  async getAnalytics(timeRange: { start: string; end: string }): Promise<VapiAnalytics> {
    const calls = await this.getCalls({
      startDate: timeRange.start,
      endDate: timeRange.end,
    });

    const callsData = calls.data || [];
    const successful = callsData.filter(call => call.status === 'ended').length;
    const failed = callsData.filter(call => call.endedReason && call.endedReason.includes('error')).length;
    const inProgress = callsData.filter(call => call.status === 'in-progress').length;

    // Calculate cost breakdown
    const costBreakdown = callsData.reduce((acc, call) => {
      if (call.costBreakdown) {
        acc.transport += call.costBreakdown.transport || 0;
        acc.stt += call.costBreakdown.stt || 0;
        acc.llm += call.costBreakdown.llm || 0;
        acc.tts += call.costBreakdown.tts || 0;
        acc.vapi += call.costBreakdown.vapi || 0;
      }
      return acc;
    }, { transport: 0, stt: 0, llm: 0, tts: 0, vapi: 0 });

    const totalCost = Object.values(costBreakdown).reduce((sum, cost) => sum + cost, 0);

    // Calculate performance metrics
    const completedCalls = callsData.filter(call => call.startedAt && call.endedAt);
    const averageCallDuration = completedCalls.length > 0 
      ? completedCalls.reduce((sum, call) => {
          const duration = (new Date(call.endedAt!).getTime() - new Date(call.startedAt!).getTime()) / 1000 / 60;
          return sum + duration;
        }, 0) / completedCalls.length 
      : 0;

    const averageLatency = completedCalls.length > 0
      ? completedCalls.reduce((sum, call) => {
          return sum + (call.performanceMetrics?.turnLatencyAverage || 0);
        }, 0) / completedCalls.length
      : 0;

    const interruptionRate = completedCalls.length > 0
      ? completedCalls.reduce((sum, call) => {
          const interruptions = (call.performanceMetrics?.numUserInterrupted || 0) + 
                               (call.performanceMetrics?.numAssistantInterrupted || 0);
          return sum + interruptions;
        }, 0) / completedCalls.length
      : 0;

    // Calculate usage metrics
    const totalMinutes = completedCalls.reduce((sum, call) => {
      const duration = (new Date(call.endedAt!).getTime() - new Date(call.startedAt!).getTime()) / 1000 / 60;
      return sum + duration;
    }, 0);

    const totalTokens = callsData.reduce((sum, call) => {
      return sum + (call.costBreakdown?.llmPromptTokens || 0) + (call.costBreakdown?.llmCompletionTokens || 0);
    }, 0);

    const totalCharacters = callsData.reduce((sum, call) => {
      return sum + (call.costBreakdown?.ttsCharacters || 0);
    }, 0);

    return {
      timeRange,
      calls: {
        total: callsData.length,
        successful,
        failed,
        inProgress,
      },
      costs: {
        total: totalCost,
        breakdown: costBreakdown,
      },
      performance: {
        averageCallDuration,
        averageLatency,
        interruptionRate,
      },
      usage: {
        totalMinutes,
        totalTokens,
        totalCharacters,
      },
    };
  }

  // Health Check
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    try {
      // Simple request to check if API is responding
      await this.makeRequest('/assistant', { params: { limit: 1 } });
      return {
        status: 'healthy',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
      };
    }
  }
}

// Singleton instance for easy access
let vapiClient: VapiClient | null = null;

export function getVapiClient(): VapiClient {
  if (!vapiClient) {
    const apiKey = process.env.VAPI_API_KEY;
    if (!apiKey) {
      throw new Error('VAPI_API_KEY environment variable is required');
    }
    vapiClient = new VapiClient({ apiKey });
  }
  return vapiClient;
}

// Export types for convenience
export * from './types';