'use client';

import { useState, useEffect } from 'react';
import { PlusIcon, FunnelIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { Agent, AgentFilters } from '@/types';
import AgentTable from '@/components/tables/AgentTable';
import AgentModal from '@/components/modals/AgentModal';
import Button from '@/components/ui/Button';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState<AgentFilters>({});
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadAgents();
  }, [filters, searchQuery]);

  const loadAgents = async () => {
    try {
      setIsLoading(true);
      
      // Mock API call
      const response = await fetch('/api/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filters, search: searchQuery }),
      });

      // Mock data
      const mockAgents: Agent[] = [
        {
          id: 'agent-1',
          name: 'Customer Support Agent',
          description: 'Handles general customer inquiries and support requests',
          tenantId: 'tenant-1',
          model: {
            id: 'gpt-4',
            name: 'GPT-4',
            version: '1.0',
            provider: 'openai',
            parameters: { temperature: 0.7, max_tokens: 500 },
          },
          status: 'active',
          type: 'both',
          phoneNumber: '+1-555-0100',
          campaignTag: 'support',
          schedule: {
            timezone: 'America/New_York',
            workingHours: {
              monday: { start: '09:00', end: '17:00', enabled: true },
              tuesday: { start: '09:00', end: '17:00', enabled: true },
              wednesday: { start: '09:00', end: '17:00', enabled: true },
              thursday: { start: '09:00', end: '17:00', enabled: true },
              friday: { start: '09:00', end: '17:00', enabled: true },
              saturday: { start: '10:00', end: '14:00', enabled: false },
              sunday: { start: '10:00', end: '14:00', enabled: false },
            },
            holidays: [],
          },
          settings: {
            maxCallDuration: 300,
            retryAttempts: 3,
            voiceSettings: {
              voice: 'alloy',
              speed: 1.0,
              pitch: 1.0,
            },
            transferRules: [],
          },
          stats: {
            totalCalls: 150,
            successRate: 88.5,
            avgCallDuration: 240,
            avgSentiment: 0.7,
            lastCallAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'agent-2',
          name: 'Sales Outreach Agent',
          description: 'Handles outbound sales calls and lead qualification',
          tenantId: 'tenant-1',
          model: {
            id: 'gpt-4',
            name: 'GPT-4',
            version: '1.0',
            provider: 'openai',
            parameters: { temperature: 0.8, max_tokens: 400 },
          },
          status: 'paused',
          type: 'outbound',
          phoneNumber: '+1-555-0101',
          campaignTag: 'sales',
          settings: {
            maxCallDuration: 600,
            retryAttempts: 5,
            voiceSettings: {
              voice: 'echo',
              speed: 1.1,
              pitch: 1.0,
            },
            transferRules: [],
          },
          stats: {
            totalCalls: 89,
            successRate: 72.3,
            avgCallDuration: 180,
            avgSentiment: 0.4,
            lastCallAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      setAgents(mockAgents);
    } catch (error) {
      console.error('Failed to load agents:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAgent = () => {
    setSelectedAgent(null);
    setIsModalOpen(true);
  };

  const handleEditAgent = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsModalOpen(true);
  };

  const handleDeleteAgent = async (agentId: string) => {
    if (confirm('Are you sure you want to delete this agent?')) {
      try {
        await fetch(`/api/agents/${agentId}`, { method: 'DELETE' });
        setAgents(agents.filter(a => a.id !== agentId));
      } catch (error) {
        console.error('Failed to delete agent:', error);
      }
    }
  };

  const handleSaveAgent = async (agentData: Partial<Agent>) => {
    try {
      if (selectedAgent) {
        // Update existing agent
        const response = await fetch(`/api/agents/${selectedAgent.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(agentData),
        });
        
        if (response.ok) {
          const updatedAgent = await response.json();
          setAgents(agents.map(a => a.id === selectedAgent.id ? updatedAgent : a));
        }
      } else {
        // Create new agent
        const response = await fetch('/api/agents', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(agentData),
        });
        
        if (response.ok) {
          const newAgent = await response.json();
          setAgents([...agents, newAgent]);
        }
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to save agent:', error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Agents</h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage your voice AI agents and their configurations
            </p>
          </div>
          <Button onClick={handleCreateAgent} leftIcon={<PlusIcon className="h-5 w-5" />}>
            Create Agent
          </Button>
        </div>

        {/* Filters */}
        <div className="card p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search agents..."
                  className="input pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                className="input"
                value={filters.status?.[0] || ''}
                onChange={(e) => setFilters({
                  ...filters,
                  status: e.target.value ? [e.target.value as any] : undefined
                })}
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="offline">Offline</option>
                <option value="in-call">In Call</option>
              </select>
              <select
                className="input"
                value={filters.type || ''}
                onChange={(e) => setFilters({
                  ...filters,
                  type: e.target.value as any || undefined
                })}
              >
                <option value="">All Types</option>
                <option value="inbound">Inbound</option>
                <option value="outbound">Outbound</option>
                <option value="both">Both</option>
              </select>
            </div>
          </div>
        </div>

        {/* Agents Table */}
        <div className="card">
          <AgentTable
            agents={agents}
            isLoading={isLoading}
            onEdit={handleEditAgent}
            onDelete={handleDeleteAgent}
          />
        </div>

        {/* Agent Modal */}
        <AgentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          agent={selectedAgent}
          onSave={handleSaveAgent}
        />
      </div>
    </DashboardLayout>
  );
}