'use client';

import { useState, useEffect } from 'react';
import { 
  BuildingOfficeIcon, 
  UsersIcon, 
  ServerIcon, 
  CurrencyDollarIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { Tenant, AnalyticsData } from '@/types';
import { formatCurrency } from '@/utils';
import StatsCard from '@/components/ui/StatsCard';
import TenantTable from '@/components/tables/TenantTable';
import SystemHealthChart from '@/components/charts/SystemHealthChart';
import RevenueChart from '@/components/charts/RevenueChart';

interface AdminStats {
  totalTenants: number;
  activeTenants: number;
  totalRevenue: number;
  totalAgents: number;
  totalCalls: number;
  systemUptime: number;
  pendingIssues: number;
  avgResponseTime: number;
}

export default function SuperAdminDashboard() {
  const [stats, setStats] = useState<AdminStats>({
    totalTenants: 0,
    activeTenants: 0,
    totalRevenue: 0,
    totalAgents: 0,
    totalCalls: 0,
    systemUptime: 0,
    pendingIssues: 0,
    avgResponseTime: 0,
  });
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [systemHealth, setSystemHealth] = useState<any>(null);
  const [revenueData, setRevenueData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      setIsLoading(true);
      
      // Mock API calls - replace with actual endpoints
      const [statsResponse, tenantsResponse, healthResponse, revenueResponse] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/tenants'),
        fetch('/api/admin/health'),
        fetch('/api/admin/revenue'),
      ]);

      // Mock data
      setStats({
        totalTenants: 156,
        activeTenants: 142,
        totalRevenue: 2450000,
        totalAgents: 1250,
        totalCalls: 125000,
        systemUptime: 99.8,
        pendingIssues: 5,
        avgResponseTime: 245,
      });

      // Mock tenants
      setTenants([
        {
          id: 'tenant-1',
          name: 'TechCorp Solutions',
          plan: 'enterprise',
          status: 'active',
          billingEmail: 'billing@techcorp.com',
          phoneNumber: '+1-555-0100',
          settings: {
            branding: {
              primaryColor: '#3b82f6',
              secondaryColor: '#06b6d4',
            },
            features: {
              callRecording: true,
              transcription: true,
              sentiment: true,
              analytics: true,
            },
            notifications: {
              email: true,
              sms: false,
              webhook: true,
            },
          },
          usageStats: {
            callsThisMonth: 2500,
            minutesThisMonth: 12500,
            storageUsedGB: 45.2,
            activeAgents: 12,
            teamMembers: 8,
          },
          createdAt: '2024-01-15T00:00:00Z',
          updatedAt: '2024-01-15T00:00:00Z',
        },
        {
          id: 'tenant-2',
          name: 'Sales Boost Inc',
          plan: 'professional',
          status: 'active',
          billingEmail: 'admin@salesboost.com',
          settings: {
            branding: {
              primaryColor: '#10b981',
              secondaryColor: '#f59e0b',
            },
            features: {
              callRecording: true,
              transcription: true,
              sentiment: false,
              analytics: true,
            },
            notifications: {
              email: true,
              sms: true,
              webhook: false,
            },
          },
          usageStats: {
            callsThisMonth: 800,
            minutesThisMonth: 3200,
            storageUsedGB: 12.8,
            activeAgents: 5,
            teamMembers: 3,
          },
          createdAt: '2024-02-01T00:00:00Z',
          updatedAt: '2024-02-01T00:00:00Z',
        },
      ]);

    } catch (error) {
      console.error('Failed to load admin data:', error);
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Global platform overview and management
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
          title="Total Tenants"
          value={stats.totalTenants.toLocaleString()}
          icon={BuildingOfficeIcon}
          trend={{ value: 8.2, isPositive: true }}
          subtitle={`${stats.activeTenants} active`}
        />
        <StatsCard
          title="Monthly Revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={CurrencyDollarIcon}
          trend={{ value: 15.3, isPositive: true }}
          subtitle="This month"
        />
        <StatsCard
          title="Total Agents"
          value={stats.totalAgents.toLocaleString()}
          icon={ServerIcon}
          trend={{ value: 12.1, isPositive: true }}
          subtitle="Across all tenants"
        />
        <StatsCard
          title="System Uptime"
          value={`${stats.systemUptime}%`}
          icon={CheckCircleIcon}
          subtitle="Last 30 days"
        />
      </div>

      {/* System Health Alert */}
      {stats.pendingIssues > 0 && (
        <div className="card p-4 border-l-4 border-warning-500 bg-warning-50 dark:bg-warning-900">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-5 w-5 text-warning-600 dark:text-warning-400 mr-2" />
            <span className="text-sm font-medium text-warning-800 dark:text-warning-200">
              {stats.pendingIssues} system issue{stats.pendingIssues > 1 ? 's' : ''} require{stats.pendingIssues === 1 ? 's' : ''} attention
            </span>
            <button className="ml-auto text-sm text-warning-600 dark:text-warning-400 hover:text-warning-800 dark:hover:text-warning-200">
              View Details
            </button>
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            System Health
          </h3>
          <SystemHealthChart data={systemHealth} />
        </div>
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Revenue Trends
          </h3>
          <RevenueChart data={revenueData} />
        </div>
      </div>

      {/* Tenants Table */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Tenant Management
            </h3>
            <button className="btn btn-primary text-sm">
              Add Tenant
            </button>
          </div>
        </div>
        <TenantTable tenants={tenants} isLoading={isLoading} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h4 className="font-medium text-gray-900 dark:text-white mb-3">System Monitoring</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">API Response Time</span>
              <span className="text-gray-900 dark:text-white">{stats.avgResponseTime}ms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Database Connections</span>
              <span className="text-success-600">Healthy</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Storage Usage</span>
              <span className="text-gray-900 dark:text-white">67% (2.1TB)</span>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <h4 className="font-medium text-gray-900 dark:text-white mb-3">Recent Activity</h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success-500 rounded-full"></div>
              <span className="text-gray-600 dark:text-gray-400">New tenant registered</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              <span className="text-gray-600 dark:text-gray-400">System update deployed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-warning-500 rounded-full"></div>
              <span className="text-gray-600 dark:text-gray-400">High API usage detected</span>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <h4 className="font-medium text-gray-900 dark:text-white mb-3">Quick Actions</h4>
          <div className="space-y-2">
            <button className="btn btn-ghost w-full text-sm justify-start">
              View Audit Logs
            </button>
            <button className="btn btn-ghost w-full text-sm justify-start">
              System Settings
            </button>
            <button className="btn btn-ghost w-full text-sm justify-start">
              Backup & Restore
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}