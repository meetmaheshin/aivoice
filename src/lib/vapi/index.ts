import { VapiClient, getVapiClient } from './client';

// Configuration management
export interface VapiConfigOptions {
  apiKey?: string;
  baseUrl?: string;
}

export function createVapiClient(options?: VapiConfigOptions): VapiClient {
  const apiKey = options?.apiKey || process.env.VAPI_API_KEY || process.env.NEXT_PUBLIC_VAPI_API_KEY;
  
  if (!apiKey) {
    throw new Error(
      'Vapi API key is required. Please set VAPI_API_KEY environment variable or pass it as an option.'
    );
  }

  return new VapiClient({
    apiKey,
    baseUrl: options?.baseUrl,
  });
}

// Utility functions for common operations
export const VapiUtils = {
  formatCurrency: (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 4,
    }).format(amount);
  },

  formatDuration: (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  },

  formatPhoneNumber: (number: string): string => {
    // Format +1234567890 to +1 (234) 567-8900
    const cleaned = number.replace(/\D/g, '');
    if (cleaned.length === 11 && cleaned.startsWith('1')) {
      return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
    }
    return number;
  },

  getCallStatusColor: (status: string): string => {
    switch (status) {
      case 'ended':
        return 'green';
      case 'in-progress':
        return 'blue';
      case 'queued':
        return 'yellow';
      case 'ringing':
        return 'orange';
      case 'forwarding':
        return 'purple';
      default:
        return 'gray';
    }
  },

  getCallStatusLabel: (status: string): string => {
    switch (status) {
      case 'ended':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'queued':
        return 'Queued';
      case 'ringing':
        return 'Ringing';
      case 'forwarding':
        return 'Forwarding';
      default:
        return 'Unknown';
    }
  },

  calculateCallDuration: (startedAt?: string, endedAt?: string): number => {
    if (!startedAt || !endedAt) return 0;
    return (new Date(endedAt).getTime() - new Date(startedAt).getTime()) / 1000;
  },

  isCallActive: (status: string): boolean => {
    return ['queued', 'ringing', 'in-progress', 'forwarding'].includes(status);
  },

  generateCallSummary: (call: any): string => {
    const duration = VapiUtils.calculateCallDuration(call.startedAt, call.endedAt);
    const cost = call.cost || 0;
    return `${VapiUtils.formatDuration(duration)} • ${VapiUtils.formatCurrency(cost)}`;
  },
};

// Error handling utilities
export class VapiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public code?: string,
    public details?: any
  ) {
    super(message);
    this.name = 'VapiError';
  }
}

export function handleVapiError(error: any): VapiError {
  if (error instanceof VapiError) {
    return error;
  }

  // Parse different error formats
  let message = 'An unknown error occurred';
  let statusCode: number | undefined;
  let code: string | undefined;
  let details: any;

  if (error.response) {
    // HTTP error response
    statusCode = error.response.status;
    message = error.response.data?.message || error.response.statusText || message;
    code = error.response.data?.code;
    details = error.response.data;
  } else if (error.message) {
    message = error.message;
  }

  return new VapiError(message, statusCode, code, details);
}

// Re-export everything from client and types
export * from './client';
export * from './types';