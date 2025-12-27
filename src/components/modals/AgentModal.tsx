'use client';

import { useState, useEffect } from 'react';
import { VapiAssistant, CreateVapiAssistant } from '../../lib/vapi';
import Button from '../ui/Button';

interface AgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  agent?: VapiAssistant | null;
  onSave: (agent: CreateVapiAssistant) => Promise<void>;
}

const DEFAULT_ASSISTANT: CreateVapiAssistant = {
  name: '',
  firstMessage: 'Hello! How can I help you today?',
  firstMessageMode: 'assistant-speaks-first',
  model: {
    provider: 'openai',
    model: 'gpt-4',
    temperature: 0.7,
    maxTokens: 500,
    messages: [
      {
        role: 'system',
        content: 'You are a helpful AI assistant. Be concise and friendly.'
      }
    ]
  },
  voice: {
    provider: 'elevenlabs',
    voiceId: 'rachel',
    speed: 1.0,
    cachingEnabled: true
  },
  transcriber: {
    provider: 'deepgram',
    language: 'en',
    confidenceThreshold: 0.8
  },
  maxDurationSeconds: 300,
  backgroundSound: 'off',
  voicemailDetection: 'off'
};

export default function AgentModal({ isOpen, onClose, agent, onSave }: AgentModalProps) {
  const [formData, setFormData] = useState<CreateVapiAssistant>(DEFAULT_ASSISTANT);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (agent) {
      setFormData({
        name: agent.name,
        firstMessage: agent.firstMessage || DEFAULT_ASSISTANT.firstMessage,
        firstMessageMode: agent.firstMessageMode || DEFAULT_ASSISTANT.firstMessageMode,
        model: agent.model,
        voice: agent.voice,
        transcriber: agent.transcriber || DEFAULT_ASSISTANT.transcriber,
        maxDurationSeconds: agent.maxDurationSeconds || DEFAULT_ASSISTANT.maxDurationSeconds,
        backgroundSound: agent.backgroundSound || DEFAULT_ASSISTANT.backgroundSound,
        voicemailDetection: agent.voicemailDetection || DEFAULT_ASSISTANT.voicemailDetection,
      });
    } else {
      setFormData(DEFAULT_ASSISTANT);
    }
    setErrors({});
  }, [agent, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Assistant name is required';
    }

    if (!formData.firstMessage?.trim()) {
      newErrors.firstMessage = 'First message is required';
    }

    if (!formData.model.model) {
      newErrors.model = 'Model selection is required';
    }

    if (!formData.voice.voiceId) {
      newErrors.voice = 'Voice selection is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error('Error saving assistant:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            {agent ? 'Edit Assistant' : 'Create New Assistant'}
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Basic Information</h4>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assistant Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter assistant name"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Message *
              </label>
              <textarea
                value={formData.firstMessage}
                onChange={(e) => setFormData({ ...formData, firstMessage: e.target.value })}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.firstMessage ? 'border-red-500' : 'border-gray-300'
                }`}
                rows={3}
                placeholder="Enter the first message the assistant will say"
              />
              {errors.firstMessage && <p className="text-red-500 text-xs mt-1">{errors.firstMessage}</p>}
            </div>
          </div>

          {/* Model Configuration */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Language Model</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Provider
                </label>
                <select
                  value={formData.model.provider}
                  onChange={(e) => setFormData({
                    ...formData,
                    model: { ...formData.model, provider: e.target.value as any }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="openai">OpenAI</option>
                  <option value="anthropic">Anthropic</option>
                  <option value="groq">Groq</option>
                  <option value="deepinfra">DeepInfra</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Model
                </label>
                <select
                  value={formData.model.model}
                  onChange={(e) => setFormData({
                    ...formData,
                    model: { ...formData.model, model: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {formData.model.provider === 'openai' && (
                    <>
                      <option value="gpt-4">GPT-4</option>
                      <option value="gpt-4-turbo">GPT-4 Turbo</option>
                      <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                    </>
                  )}
                  {formData.model.provider === 'anthropic' && (
                    <>
                      <option value="claude-3-opus-20240229">Claude 3 Opus</option>
                      <option value="claude-3-sonnet-20240229">Claude 3 Sonnet</option>
                      <option value="claude-3-haiku-20240307">Claude 3 Haiku</option>
                    </>
                  )}
                  {formData.model.provider === 'groq' && (
                    <>
                      <option value="llama3-70b-8192">Llama 3 70B</option>
                      <option value="llama3-8b-8192">Llama 3 8B</option>
                      <option value="mixtral-8x7b-32768">Mixtral 8x7B</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Temperature
                </label>
                <input
                  type="number"
                  min="0"
                  max="2"
                  step="0.1"
                  value={formData.model.temperature}
                  onChange={(e) => setFormData({
                    ...formData,
                    model: { ...formData.model, temperature: parseFloat(e.target.value) }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Tokens
                </label>
                <input
                  type="number"
                  min="50"
                  max="4000"
                  value={formData.model.maxTokens}
                  onChange={(e) => setFormData({
                    ...formData,
                    model: { ...formData.model, maxTokens: parseInt(e.target.value) }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Voice Configuration */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Voice Settings</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Voice Provider
                </label>
                <select
                  value={formData.voice.provider}
                  onChange={(e) => setFormData({
                    ...formData,
                    voice: { ...formData.voice, provider: e.target.value as any }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="elevenlabs">ElevenLabs</option>
                  <option value="azure">Azure</option>
                  <option value="playht">PlayHT</option>
                  <option value="openai">OpenAI</option>
                  <option value="deepgram">Deepgram</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Voice ID
                </label>
                <select
                  value={formData.voice.voiceId}
                  onChange={(e) => setFormData({
                    ...formData,
                    voice: { ...formData.voice, voiceId: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {formData.voice.provider === 'elevenlabs' && (
                    <>
                      <option value="rachel">Rachel</option>
                      <option value="drew">Drew</option>
                      <option value="clyde">Clyde</option>
                      <option value="paul">Paul</option>
                    </>
                  )}
                  {formData.voice.provider === 'azure' && (
                    <>
                      <option value="andrew">Andrew</option>
                      <option value="jenny">Jenny</option>
                      <option value="guy">Guy</option>
                      <option value="davis">Davis</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Speech Speed: {formData.voice.speed}x
              </label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={formData.voice.speed}
                onChange={(e) => setFormData({
                  ...formData,
                  voice: { ...formData.voice, speed: parseFloat(e.target.value) }
                })}
                className="w-full"
              />
            </div>
          </div>

          {/* Settings */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Advanced Settings</h4>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Max Call Duration (seconds)
              </label>
              <input
                type="number"
                min="30"
                max="3600"
                value={formData.maxDurationSeconds}
                onChange={(e) => setFormData({
                  ...formData,
                  maxDurationSeconds: parseInt(e.target.value)
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
            >
              {agent ? 'Update Assistant' : 'Create Assistant'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
} 
