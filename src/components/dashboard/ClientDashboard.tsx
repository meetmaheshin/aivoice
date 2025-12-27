'use client';

import { useState, useEffect } from 'react';
import { 
  PhoneIcon, 
  UserGroupIcon, 
  CpuChipIcon, 
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ClockIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { AnalyticsData, Call, Agent } from '@/types';
import { formatCurrency, formatDuration } from '@/utils';
import StatsCard from '@/components/ui/StatsCard';
import CallsChart from '@/components/charts/CallsChart';
import SentimentChart from '@/components/charts/SentimentChart';
import RecentCallsTable from '@/components/tables/RecentCallsTable';
import AgentStatusCard from '@/components/cards/AgentStatusCard';

interface DashboardStats {
  totalCalls: number;
  successRate: number;
  avgCallDuration: number;
  activeAgents: number;
  callsToday: number;
  revenue: number;
  avgSentiment: number;
  pendingIssues: number;
}

export default function ClientDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCalls: 0,
    successRate: 0,
    avgCallDuration: 0,
    activeAgents: 0,
    callsToday: 0,
    revenue: 0,
    avgSentiment: 0,
    pendingIssues: 0,
  });
  const [recentCalls, setRecentCalls] = useState<Call[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Mock API calls - replace with actual API endpoints
      const [statsResponse, callsResponse, agentsResponse, analyticsResponse] = await Promise.all([
        fetch('/api/dashboard/stats'),
        fetch('/api/calls?limit=5'),
        fetch('/api/agents'),
        fetch('/api/analytics?period=7d'),
      ]);

      // Mock data for demonstration
      setStats({
        totalCalls: 1250,
        successRate: 85.4,
        avgCallDuration: 245,
        activeAgents: 8,
        callsToday: 47,
        revenue: 12450,
        avgSentiment: 0.65,
        pendingIssues: 3,
      });

      // Mock recent calls
      setRecentCalls([
        {
          id: '1',
          tenantId: 'tenant-1',
          agentId: 'agent-1',
          contactNumber: '+1-555-0101',
          direction: 'outbound',
          status: 'completed',
          startTime: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          endTime: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
          duration: 300,
          outcome: {
            type: 'success',
            followUpRequired: false,
            actionsTaken: ['Information provided'],
          },
          sentiment: { overall: 0.8, emotions: { joy: 0.8, anger: 0.1, fear: 0.1, sadness: 0.0, surprise: 0.0 }, confidence: 0.9 },
          createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          metadata: {},
        },
        // Add more mock calls...
      ]);

      // Mock agents
      setAgents([
        {
          id: 'agent-1',
          name: 'Customer Support Agent',
          tenantId: 'tenant-1',
          model: { id: 'gpt-4', name: 'GPT-4', version: '1.0', provider: 'openai', parameters: {} },
          status: 'active',
          type: 'both',
          settings: {
            maxCallDuration: 300,
            retryAttempts: 3,
            voiceSettings: { voice: 'alloy', speed: 1.0, pitch: 1.0 },
            transferRules: [],
          },
          stats: {
            totalCalls: 150,
            successRate: 88.5,
            avgCallDuration: 240,
            avgSentiment: 0.7,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        // Add more mock agents...
      ]);

    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="card p-6">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Overview of your voice AI platform performance
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select className="input text-sm">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Calls"
          value={stats.totalCalls.toLocaleString()}
          icon={PhoneIcon}
          trend={{ value: 12.5, isPositive: true }}
          subtitle={`${stats.callsToday} today`}
        />
        <StatsCard
          title="Success Rate"
          value={`${stats.successRate}%`}
          icon={ArrowTrendingUpIcon}
          trend={{ value: 2.1, isPositive: true }}
          subtitle="Above average"
        />
        <StatsCard
          title="Avg Duration"
          value={formatDuration(stats.avgCallDuration)}
          icon={ClockIcon}
          trend={{ value: 5.3, isPositive: false }}
          subtitle="Per call"
        />
        <StatsCard
          title="Active Agents"
          value={stats.activeAgents.toString()}
          icon={CpuChipIcon}
          subtitle="Currently running"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Call Volume
          </h3>
          <CallsChart data={analyticsData} />
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Sentiment Analysis
          </h3>
          <SentimentChart data={analyticsData} />
        </div>
      </div>

      {/* Recent Activity & Agent Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Recent Calls
            </h3>
            <button className="btn btn-ghost text-sm">View all</button>
          </div>
          <RecentCallsTable calls={recentCalls} />
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Agent Status
          </h3>
          <div className="space-y-4">
            {agents.slice(0, 3).map((agent) => (
              <AgentStatusCard key={agent.id} agent={agent} />
            ))}
          </div>
          <button className="btn btn-ghost w-full mt-4 text-sm">
            View all agents
          </button>
        </div>
      </div>

      {/* Alerts & Notifications */}
      {stats.pendingIssues > 0 && (
        <div className="card p-4 border-l-4 border-warning-500 bg-warning-50 dark:bg-warning-900">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-5 w-5 text-warning-600 dark:text-warning-400 mr-2" />
            <span className="text-sm font-medium text-warning-800 dark:text-warning-200">
              {stats.pendingIssues} issue{stats.pendingIssues > 1 ? 's' : ''} require{stats.pendingIssues === 1 ? 's' : ''} attention
            </span>
          </div>
        </div>
      )}
    </div>
  );
}