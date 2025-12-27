'use client';

import React, { useState } from 'react';
import {
  PlusIcon,
  Cog6ToothIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';

interface Integration {
  id: string;
  name: string;
  description: string;
  category: 'crm' | 'communication' | 'analytics' | 'productivity' | 'security';
  status: 'connected' | 'available' | 'error';
  icon: React.ComponentType<any>;
  features: string[];
  setupComplexity: 'easy' | 'medium' | 'advanced';
  pricing: string;
  lastSync?: string;
}

const integrations: Integration[] = [
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'Sync contacts and call data with your Salesforce CRM',
    category: 'crm',
    status: 'connected',
    icon: GlobeAltIcon,
    features: ['Contact sync', 'Lead management', 'Call logging', 'Opportunity tracking'],
    setupComplexity: 'medium',
    pricing: 'Free',
    lastSync: '2 minutes ago',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'Integrate with HubSpot CRM for seamless lead management',
    category: 'crm',
    status: 'available',
    icon: GlobeAltIcon,
    features: ['Contact sync', 'Deal tracking', 'Email integration', 'Analytics'],
    setupComplexity: 'easy',
    pricing: 'Free',
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Get call notifications and updates in your Slack channels',
    category: 'communication',
    status: 'connected',
    icon: ChatBubbleLeftRightIcon,
    features: ['Real-time notifications', 'Call summaries', 'Team alerts', 'Custom webhooks'],
    setupComplexity: 'easy',
    pricing: 'Free',
    lastSync: '5 minutes ago',
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Connect with 5000+ apps through automated workflows',
    category: 'productivity',
    status: 'available',
    icon: WrenchScrewdriverIcon,
    features: ['Workflow automation', 'Data sync', 'Trigger actions', 'Multi-app integration'],
    setupComplexity: 'medium',
    pricing: 'Freemium',
  },
  {
    id: 'twilio',
    name: 'Twilio',
    description: 'Advanced voice and SMS capabilities powered by Twilio',
    category: 'communication',
    status: 'error',
    icon: PhoneIcon,
    features: ['Voice calls', 'SMS messaging', 'Call recording', 'Global reach'],
    setupComplexity: 'advanced',
    pricing: 'Pay per use',
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Track call campaign performance and user behavior',
    category: 'analytics',
    status: 'available',
    icon: InformationCircleIcon,
    features: ['Campaign tracking', 'Conversion analytics', 'User behavior', 'Custom events'],
    setupComplexity: 'medium',
    pricing: 'Free',
  },
];

const helpArticles = [
  {
    id: '1',
    title: 'Getting Started with Voice AI Campaigns',
    category: 'Getting Started',
    readTime: '5 min',
    views: 2340,
  },
  {
    id: '2',
    title: 'Setting Up CRM Integrations',
    category: 'Integrations',
    readTime: '8 min',
    views: 1890,
  },
  {
    id: '3',
    title: 'Understanding Call Analytics',
    category: 'Analytics',
    readTime: '6 min',
    views: 1567,
  },
  {
    id: '4',
    title: 'Troubleshooting Common Issues',
    category: 'Troubleshooting',
    readTime: '10 min',
    views: 2100,
  },
  {
    id: '5',
    title: 'API Documentation and Webhooks',
    category: 'Developers',
    readTime: '15 min',
    views: 987,
  },
];

export default function IntegrationsPage() {
  const [activeTab, setActiveTab] = useState<'integrations' | 'help'>('integrations');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSetupModal, setShowSetupModal] = useState<string | null>(null);

  const filteredIntegrations = integrations.filter(integration => {
    const matchesCategory = selectedCategory === 'all' || integration.category === selectedCategory;
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
      case 'available': return 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300';
      case 'error': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected': return CheckCircleIcon;
      case 'error': return ExclamationTriangleIcon;
      default: return InformationCircleIcon;
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'easy': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'advanced': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Integrations & Help
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Connect your favorite tools and get help when you need it
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('integrations')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'integrations'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              Integrations
            </button>
            <button
              onClick={() => setActiveTab('help')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'help'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              Help Center
            </button>
          </nav>
        </div>
      </div>

      {activeTab === 'integrations' ? (
        <div>
          {/* Search and Filters */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search integrations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Categories</option>
              <option value="crm">CRM</option>
              <option value="communication">Communication</option>
              <option value="analytics">Analytics</option>
              <option value="productivity">Productivity</option>
              <option value="security">Security</option>
            </select>
          </div>

          {/* Integrations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIntegrations.map((integration) => {
              const StatusIcon = getStatusIcon(integration.status);
              return (
                <div
                  key={integration.id}
                  className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mr-3">
                        <integration.icon className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {integration.name}
                        </h3>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(integration.status)}`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {integration.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                    {integration.description}
                  </p>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-500 dark:text-gray-400">Setup Complexity</span>
                      <span className={`font-medium ${getComplexityColor(integration.setupComplexity)}`}>
                        {integration.setupComplexity}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-500 dark:text-gray-400">Pricing</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {integration.pricing}
                      </span>
                    </div>
                    {integration.lastSync && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Last Sync</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {integration.lastSync}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Features</h4>
                    <div className="flex flex-wrap gap-1">
                      {integration.features.slice(0, 3).map((feature) => (
                        <span
                          key={feature}
                          className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                      {integration.features.length > 3 && (
                        <span className="inline-block text-gray-500 dark:text-gray-400 px-2 py-1 text-xs">
                          +{integration.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    {integration.status === 'connected' ? (
                      <>
                        <button className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center">
                          <Cog6ToothIcon className="w-4 h-4 mr-1" />
                          Configure
                        </button>
                        <button className="bg-red-100 hover:bg-red-200 dark:bg-red-900 dark:hover:bg-red-800 text-red-700 dark:text-red-300 py-2 px-3 rounded-lg text-sm font-medium">
                          Disconnect
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setShowSetupModal(integration.id)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center"
                      >
                        <PlusIcon className="w-4 h-4 mr-1" />
                        Connect
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div>
          {/* Help Center */}
          <div className="mb-6">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search help articles..."
                className="pl-10 pr-4 py-3 w-full border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white text-lg"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 text-center">
              <ChatBubbleLeftRightIcon className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                Live Chat Support
              </h3>
              <p className="text-blue-700 dark:text-blue-300 text-sm mb-4">
                Get instant help from our support team
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
                Start Chat
              </button>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 text-center">
              <EnvelopeIcon className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-2">
                Email Support
              </h3>
              <p className="text-green-700 dark:text-green-300 text-sm mb-4">
                Send us a detailed message about your issue
              </p>
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
                Send Email
              </button>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6 text-center">
              <PhoneIcon className="w-12 h-12 text-purple-600 dark:text-purple-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-2">
                Phone Support
              </h3>
              <p className="text-purple-700 dark:text-purple-300 text-sm mb-4">
                Schedule a call with our experts
              </p>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
                Schedule Call
              </button>
            </div>
          </div>

          {/* Popular Articles */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Popular Articles
            </h2>
            <div className="space-y-4">
              {helpArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start">
                      <DocumentTextIcon className="w-6 h-6 text-gray-400 mt-1 mr-4" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {article.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-xs">
                            {article.category}
                          </span>
                          <span>{article.readTime} read</span>
                          <span>{article.views.toLocaleString()} views</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Setup Modal */}
      {showSetupModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Setup Integration
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Follow the setup instructions to connect this integration.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowSetupModal(null)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowSetupModal(null)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium"
              >
                Continue Setup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}