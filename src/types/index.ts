// User roles and permissions
export type UserRole = 'super_admin' | 'client_admin' | 'client_user';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  tenantId?: string;
  avatar?: string;
  isEmailVerified: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
  twoFactorEnabled: boolean;
}

// Tenant/Client types
export interface Tenant {
  id: string;
  name: string;
  domain?: string;
  logo?: string;
  plan: 'starter' | 'professional' | 'enterprise';
  status: 'active' | 'suspended' | 'pending';
  billingEmail: string;
  phoneNumber?: string;
  address?: Address;
  settings: TenantSettings;
  createdAt: string;
  updatedAt: string;
  usageStats: UsageStats;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface TenantSettings {
  branding: {
    primaryColor: string;
    secondaryColor: string;
    logo?: string;
    favicon?: string;
  };
  features: {
    callRecording: boolean;
    transcription: boolean;
    sentiment: boolean;
    analytics: boolean;
  };
  notifications: {
    email: boolean;
    sms: boolean;
    webhook: boolean;
  };
}

// Agent types
export interface Agent {
  id: string;
  name: string;
  description?: string;
  tenantId: string;
  model: AIModel;
  status: 'active' | 'paused' | 'in-call' | 'offline';
  type: 'inbound' | 'outbound' | 'both';
  phoneNumber?: string;
  campaignTag?: string;
  schedule?: Schedule;
  script?: string;
  settings: AgentSettings;
  stats: AgentStats;
  createdAt: string;
  updatedAt: string;
}

export interface AIModel {
  id: string;
  name: string;
  version: string;
  provider: 'openai' | 'anthropic' | 'google' | 'custom';
  parameters: Record<string, any>;
}

export interface Schedule {
  timezone: string;
  workingHours: {
    [key: string]: { start: string; end: string; enabled: boolean };
  };
  holidays: string[];
}

export interface AgentSettings {
  maxCallDuration: number;
  retryAttempts: number;
  voiceSettings: {
    voice: string;
    speed: number;
    pitch: number;
  };
  transferRules: TransferRule[];
}

export interface TransferRule {
  condition: string;
  action: 'transfer' | 'voicemail' | 'callback';
  target?: string;
}

export interface AgentStats {
  totalCalls: number;
  successRate: number;
  avgCallDuration: number;
  avgSentiment: number;
  lastCallAt?: string;
}

// Call types
export interface Call {
  id: string;
  tenantId: string;
  agentId: string;
  contactNumber: string;
  direction: 'inbound' | 'outbound';
  status: 'completed' | 'missed' | 'failed' | 'in-progress';
  startTime: string;
  endTime?: string;
  duration?: number;
  outcome?: CallOutcome;
  transcript?: string;
  summary?: string;
  sentiment?: SentimentScore;
  recording?: string;
  metadata: Record<string, any>;
  createdAt: string;
}

export interface CallOutcome {
  type: 'success' | 'no_answer' | 'busy' | 'failed' | 'transferred';
  details?: string;
  followUpRequired: boolean;
  actionsTaken: string[];
}

export interface SentimentScore {
  overall: number; // -1 to 1
  emotions: {
    joy: number;
    anger: number;
    fear: number;
    sadness: number;
    surprise: number;
  };
  confidence: number;
}

// Campaign types
export interface Campaign {
  id: string;
  name: string;
  description?: string;
  tenantId: string;
  status: 'active' | 'paused' | 'completed' | 'draft';
  type: 'outbound' | 'inbound';
  agentIds: string[];
  contacts: Contact[];
  workflow: WorkflowNode[];
  schedule?: Schedule;
  settings: CampaignSettings;
  stats: CampaignStats;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  id: string;
  firstName?: string;
  lastName?: string;
  phoneNumber: string;
  email?: string;
  customFields: Record<string, any>;
  status: 'pending' | 'contacted' | 'completed' | 'do_not_call';
  lastContactedAt?: string;
}

export interface WorkflowNode {
  id: string;
  type: 'start' | 'message' | 'question' | 'condition' | 'action' | 'end';
  position: { x: number; y: number };
  data: Record<string, any>;
  connections: string[];
}

export interface CampaignSettings {
  maxAttempts: number;
  attemptInterval: number;
  workingHours: Schedule;
  compliance: {
    dncRespect: boolean;
    optOutKeyword: string;
    disclaimers: string[];
  };
}

export interface CampaignStats {
  totalContacts: number;
  contacted: number;
  completed: number;
  successRate: number;
  avgCallDuration: number;
  avgSentiment: number;
}

// Analytics and reporting
export interface AnalyticsData {
  timeRange: {
    start: string;
    end: string;
  };
  totalCalls: number;
  successRate: number;
  avgCallDuration: number;
  avgSentiment: number;
  callsByHour: Record<string, number>;
  callsByDay: Record<string, number>;
  agentPerformance: AgentPerformance[];
  sentimentTrends: SentimentTrend[];
  outcomeDistribution: Record<string, number>;
}

export interface AgentPerformance {
  agentId: string;
  agentName: string;
  totalCalls: number;
  successRate: number;
  avgDuration: number;
  avgSentiment: number;
}

export interface SentimentTrend {
  date: string;
  positive: number;
  neutral: number;
  negative: number;
}

// Billing types
export interface BillingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: 'monthly' | 'yearly';
  features: PlanFeature[];
  limits: PlanLimits;
}

export interface PlanFeature {
  name: string;
  description: string;
  included: boolean;
  limit?: number;
}

export interface PlanLimits {
  maxAgents: number;
  maxCallsPerMonth: number;
  maxStorageGB: number;
  maxTeamMembers: number;
}

export interface Invoice {
  id: string;
  tenantId: string;
  amount: number;
  currency: string;
  status: 'paid' | 'pending' | 'overdue' | 'failed';
  issueDate: string;
  dueDate: string;
  paidDate?: string;
  items: InvoiceItem[];
  downloadUrl?: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface UsageStats {
  callsThisMonth: number;
  minutesThisMonth: number;
  storageUsedGB: number;
  activeAgents: number;
  teamMembers: number;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  isRead: boolean;
  actionUrl?: string;
  createdAt: string;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Filter and search types
export interface CallFilters {
  dateRange?: {
    start: string;
    end: string;
  };
  agentIds?: string[];
  status?: Call['status'][];
  direction?: Call['direction'];
  sentiment?: 'positive' | 'neutral' | 'negative';
  search?: string;
}

export interface AgentFilters {
  status?: Agent['status'][];
  type?: Agent['type'];
  campaignTag?: string;
  search?: string;
}

// Theme and UI types
export interface ThemeSettings {
  mode: 'light' | 'dark' | 'system';
  primaryColor: string;
  accentColor: string;
  fontSize: 'small' | 'medium' | 'large';
}

export interface TableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  render?: (value: any, item: T) => React.ReactNode;
  width?: string;
}

export interface SortConfig {
  field: string;
  direction: 'asc' | 'desc';
}