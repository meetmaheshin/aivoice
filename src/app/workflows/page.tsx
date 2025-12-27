'use client';

import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import {
  PlusIcon,
  PlayIcon,
  PauseIcon,
  TrashIcon,
  ArrowPathIcon,
  ClockIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  BeakerIcon,
  CogIcon,
} from '@heroicons/react/24/outline';

interface WorkflowNode {
  id: string;
  type: 'trigger' | 'action' | 'condition' | 'delay';
  title: string;
  description: string;
  config: Record<string, any>;
  position: { x: number; y: number };
}

interface Campaign {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  nodes: WorkflowNode[];
  connections: Array<{ from: string; to: string }>;
  created: string;
  lastModified: string;
  callsMade: number;
  successRate: number;
}

const nodeTypes = [
  {
    type: 'trigger',
    title: 'Start Campaign',
    description: 'Trigger point for the workflow',
    icon: PlayIcon,
    color: 'bg-green-500',
  },
  {
    type: 'action',
    title: 'Make Call',
    description: 'Initiate a phone call',
    icon: PhoneIcon,
    color: 'bg-blue-500',
  },
  {
    type: 'action',
    title: 'Send Message',
    description: 'Send SMS or email',
    icon: ChatBubbleLeftRightIcon,
    color: 'bg-purple-500',
  },
  {
    type: 'condition',
    title: 'Check Response',
    description: 'Branch based on call outcome',
    icon: BeakerIcon,
    color: 'bg-yellow-500',
  },
  {
    type: 'delay',
    title: 'Wait',
    description: 'Add delay between actions',
    icon: ClockIcon,
    color: 'bg-gray-500',
  },
  {
    type: 'action',
    title: 'Update Record',
    description: 'Modify contact information',
    icon: CogIcon,
    color: 'bg-indigo-500',
  },
];

export default function WorkflowsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: '1',
      name: 'Lead Generation Campaign',
      status: 'active',
      nodes: [],
      connections: [],
      created: '2024-11-01',
      lastModified: '2024-11-06',
      callsMade: 1250,
      successRate: 68.5,
    },
    {
      id: '2',
      name: 'Follow-up Sequence',
      status: 'paused',
      nodes: [],
      connections: [],
      created: '2024-10-28',
      lastModified: '2024-11-05',
      callsMade: 890,
      successRate: 72.1,
    },
  ]);

  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [workflowNodes, setWorkflowNodes] = useState<WorkflowNode[]>([]);
  const [showBuilder, setShowBuilder] = useState(false);

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(workflowNodes);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setWorkflowNodes(items);
  };

  const addNode = (nodeType: any) => {
    const newNode: WorkflowNode = {
      id: `node-${Date.now()}`,
      type: nodeType.type,
      title: nodeType.title,
      description: nodeType.description,
      config: {},
      position: { x: 0, y: workflowNodes.length * 120 },
    };
    setWorkflowNodes([...workflowNodes, newNode]);
  };

  const removeNode = (nodeId: string) => {
    setWorkflowNodes(workflowNodes.filter(node => node.id !== nodeId));
  };

  const createNewCampaign = () => {
    const newCampaign: Campaign = {
      id: `campaign-${Date.now()}`,
      name: 'New Campaign',
      status: 'draft',
      nodes: [],
      connections: [],
      created: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0],
      callsMade: 0,
      successRate: 0,
    };
    setCampaigns([...campaigns, newCampaign]);
    setSelectedCampaign(newCampaign.id);
    setShowBuilder(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (showBuilder) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Builder Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowBuilder(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  ← Back to Campaigns
                </button>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Workflow Builder
                </h1>
              </div>
              <div className="flex items-center space-x-3">
                <button className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300">
                  Save Draft
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  Deploy Campaign
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex h-[calc(100vh-80px)]">
          {/* Node Palette */}
          <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Workflow Components
            </h3>
            <div className="space-y-3">
              {nodeTypes.map((nodeType) => (
                <div
                  key={nodeType.type}
                  onClick={() => addNode(nodeType)}
                  className="flex items-center p-3 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <div className={`w-10 h-10 ${nodeType.color} rounded-lg flex items-center justify-center mr-3`}>
                    <nodeType.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white text-sm">
                      {nodeType.title}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {nodeType.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 bg-gray-100 dark:bg-gray-900 p-6">
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="workflow-canvas">
                {(provided) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="min-h-full"
                  >
                    {workflowNodes.length === 0 ? (
                      <div className="flex items-center justify-center h-96 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                        <div className="text-center">
                          <PlayIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                            Start Building Your Workflow
                          </h3>
                          <p className="text-gray-500 dark:text-gray-400">
                            Drag components from the left panel to create your campaign workflow
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {workflowNodes.map((node, index) => (
                          <Draggable key={node.id} draggableId={node.id} index={index}>
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 shadow-sm"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                                      nodeTypes.find(t => t.type === node.type)?.color || 'bg-gray-500'
                                    }`}>
                                      {React.createElement(
                                        nodeTypes.find(t => t.type === node.type)?.icon || PlayIcon,
                                        { className: 'w-4 h-4 text-white' }
                                      )}
                                    </div>
                                    <div>
                                      <div className="font-medium text-gray-900 dark:text-white">
                                        {node.title}
                                      </div>
                                      <div className="text-sm text-gray-500 dark:text-gray-400">
                                        {node.description}
                                      </div>
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => removeNode(node.id)}
                                    className="text-gray-400 hover:text-red-500"
                                  >
                                    <TrashIcon className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                      </div>
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          </div>

          {/* Properties Panel */}
          <div className="w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Properties
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Campaign Name
                </label>
                <input
                  type="text"
                  defaultValue="New Campaign"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Audience
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
                  <option>All Contacts</option>
                  <option>New Leads</option>
                  <option>Existing Customers</option>
                  <option>Custom Segment</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Schedule
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
                  <option>Start Immediately</option>
                  <option>Schedule for Later</option>
                  <option>Recurring Campaign</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Campaign Workflows
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Create and manage automated calling campaigns
            </p>
          </div>
          <button
            onClick={createNewCampaign}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <PlusIcon className="w-5 h-5" />
            <span>New Campaign</span>
          </button>
        </div>
      </div>

      {/* Campaign Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((campaign) => (
          <div
            key={campaign.id}
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {campaign.name}
              </h3>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(campaign.status)}`}>
                {campaign.status}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Calls Made</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {campaign.callsMade.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Success Rate</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {campaign.successRate}%
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Last Modified</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {campaign.lastModified}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  setSelectedCampaign(campaign.id);
                  setShowBuilder(true);
                }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm font-medium"
              >
                Edit Workflow
              </button>
              {campaign.status === 'active' ? (
                <button className="bg-yellow-600 hover:bg-yellow-700 text-white p-2 rounded-lg">
                  <PauseIcon className="w-4 h-4" />
                </button>
              ) : (
                <button className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg">
                  <PlayIcon className="w-4 h-4" />
                </button>
              )}
              <button className="bg-gray-600 hover:bg-gray-700 text-white p-2 rounded-lg">
                <ArrowPathIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}