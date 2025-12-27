// Vapi API Types - Based on official documentation
// Generated from: https://docs.vapi.ai/api-reference

export interface VapiConfig {
  apiKey: string;
  baseUrl?: string;
}

// Assistant Types
export interface VapiAssistant {
  id: string;
  orgId: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  firstMessage?: string;
  firstMessageMode?: 'assistant-speaks-first' | 'assistant-waits-for-user';
  model: {
    provider: 'openai' | 'anthropic' | 'groq' | 'deepinfra';
    model: string;
    temperature?: number;
    maxTokens?: number;
    messages?: Array<{
      role: 'system' | 'user' | 'assistant';
      content: string;
    }>;
  };
  voice: {
    provider: 'azure' | 'elevenlabs' | 'playht' | 'openai' | 'deepgram';
    voiceId: string;
    speed?: number;
    cachingEnabled?: boolean;
  };
  transcriber?: {
    provider: 'assembly-ai' | 'deepgram' | 'gladia' | 'talkscriber';
    language?: string;
    confidenceThreshold?: number;
  };
  tools?: Array<{
    type: 'apiRequest' | 'function';
    name: string;
    description: string;
    url?: string;
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    headers?: Record<string, string>;
    body?: any;
  }>;
  maxDurationSeconds?: number;
  backgroundSound?: 'off' | 'office';
  voicemailDetection?: 'off' | 'voicemail_detection_on';
  endCallMessage?: string;
  endCallPhrases?: string[];
  metadata?: Record<string, any>;
}

// Call Types
export interface VapiCall {
  id: string;
  orgId: string;
  createdAt: string;
  updatedAt: string;
  type: 'inboundPhoneCall' | 'outboundPhoneCall' | 'webCall';
  status: 'queued' | 'ringing' | 'in-progress' | 'forwarding' | 'ended';
  endedReason?: string;
  startedAt?: string;
  endedAt?: string;
  cost?: number;
  costBreakdown?: {
    transport: number;
    stt: number;
    llm: number;
    tts: number;
    vapi: number;
    total: number;
    llmPromptTokens: number;
    llmCompletionTokens: number;
    ttsCharacters: number;
  };
  messages?: Array<{
    role: 'user' | 'assistant' | 'system';
    message: string;
    time: number;
    endTime?: number;
    secondsFromStart: number;
    duration: number;
  }>;
  recording?: {
    recordingUrl?: string;
    stereoRecordingUrl?: string;
    videoRecordingUrl?: string;
  };
  transcript?: string;
  summary?: string;
  analysis?: {
    summary?: string;
    structuredData?: any;
    successEvaluation?: string;
  };
  performanceMetrics?: {
    modelLatencyAverage: number;
    voiceLatencyAverage: number;
    transcriberLatencyAverage: number;
    turnLatencyAverage: number;
    numUserInterrupted: number;
    numAssistantInterrupted: number;
  };
  assistantId?: string;
  customerId?: string;
  phoneNumberId?: string;
}

// Phone Number Types
export interface VapiPhoneNumber {
  id: string;
  orgId: string;
  createdAt: string;
  updatedAt: string;
  twilioPhoneNumber: string;
  twilioAccountSid: string;
  name?: string;
  assistantId?: string;
  fallbackDestination?: {
    type: 'number' | 'sip';
    number?: string;
    message?: string;
  };
}

// Metrics and Analytics
export interface VapiMetrics {
  totalCalls: number;
  totalMinutes: number;
  totalCost: number;
  averageCallDuration: number;
  averageCost: number;
  successRate: number;
  callsToday: number;
  costToday: number;
  callsThisWeek: number;
  costThisWeek: number;
  callsThisMonth: number;
  costThisMonth: number;
}

export interface VapiAnalytics {
  timeRange: {
    start: string;
    end: string;
  };
  calls: {
    total: number;
    successful: number;
    failed: number;
    inProgress: number;
  };
  costs: {
    total: number;
    breakdown: {
      transport: number;
      stt: number;
      llm: number;
      tts: number;
      vapi: number;
    };
  };
  performance: {
    averageCallDuration: number;
    averageLatency: number;
    interruptionRate: number;
  };
  usage: {
    totalMinutes: number;
    totalTokens: number;
    totalCharacters: number;
  };
}

// API Response Types
export interface VapiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

export interface VapiListResponse<T> {
  data: T[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
}

// Error Types
export interface VapiError {
  message: string;
  code?: string;
  statusCode?: number;
  details?: any;
}

// Request Options
export interface VapiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  params?: Record<string, string | number | boolean>;
}

// Create/Update Types
export type CreateVapiAssistant = Omit<VapiAssistant, 'id' | 'orgId' | 'createdAt' | 'updatedAt'>;
export type UpdateVapiAssistant = Partial<CreateVapiAssistant>;

export type CreateVapiCall = {
  assistantId?: string;
  phoneNumberId?: string;
  customerId?: string;
  type: 'inboundPhoneCall' | 'outboundPhoneCall' | 'webCall';
  customer?: {
    number?: string;
    name?: string;
    email?: string;
  };
};

// Filter Types
export interface CallFilters {
  assistantId?: string;
  status?: VapiCall['status'];
  startDate?: string;
  endDate?: string;
  limit?: number;
  offset?: number;
}

export interface AssistantFilters {
  name?: string;
  limit?: number;
  offset?: number;
}