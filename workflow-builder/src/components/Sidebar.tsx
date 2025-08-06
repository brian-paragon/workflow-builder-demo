import React, { useState } from 'react';
import { Plus, Search, Filter, Zap, Settings } from 'lucide-react';
import { integrations } from '../data/integrations';
import { Integration, TriggerTemplate, ActionTemplate } from '../types/workflow';

interface SidebarProps {
  onAddNode: (type: 'trigger' | 'action', integration: Integration, template: TriggerTemplate | ActionTemplate) => void;
  onConnectIntegration: (integrationType: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onAddNode, onConnectIntegration }) => {
  const [activeTab, setActiveTab] = useState<'triggers' | 'actions'>('triggers');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null);

  const filteredIntegrations = integrations.filter(integration =>
    integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    integration.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDragStart = (
    event: React.DragEvent,
    type: 'trigger' | 'action',
    integration: Integration,
    template: TriggerTemplate | ActionTemplate
  ) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({
      type,
      integration,
      template
    }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Workflow Builder</h2>
        
        {/* Tab switcher */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
          <button
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'triggers'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            onClick={() => setActiveTab('triggers')}
          >
            <Zap className="w-4 h-4 inline mr-2" />
            Triggers
          </button>
          <button
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'actions'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            onClick={() => setActiveTab('actions')}
          >
            <Settings className="w-4 h-4 inline mr-2" />
            Actions
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {filteredIntegrations.map((integration) => (
          <div key={integration.type} className="border-b border-gray-100">
            {/* Integration header */}
            <div 
              className="p-4 cursor-pointer hover:bg-gray-50 flex items-center justify-between"
              onClick={() => setSelectedIntegration(
                selectedIntegration === integration.type ? null : integration.type
              )}
            >
              <div className="flex items-center space-x-3">
                <img
                  src={integration.icon}
                  alt={integration.name}
                  className="w-8 h-8"
                />
                <div>
                  <h3 className="font-medium text-gray-900 text-sm">{integration.name}</h3>
                  <p className="text-xs text-gray-500">{integration.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {!integration.isConnected && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onConnectIntegration(integration.type);
                    }}
                    className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
                  >
                    Connect
                  </button>
                )}
                <div className={`w-2 h-2 rounded-full ${
                  integration.isConnected ? 'bg-green-400' : 'bg-gray-300'
                }`} />
              </div>
            </div>

            {/* Templates list */}
            {selectedIntegration === integration.type && (
              <div className="bg-gray-50">
                {activeTab === 'triggers' && integration.triggers.map((trigger) => (
                  <div
                    key={trigger.id}
                    className="p-3 mx-4 mb-2 bg-white rounded border border-gray-200 cursor-move hover:shadow-sm transition-shadow"
                    draggable={integration.isConnected}
                    onDragStart={(e) => handleDragStart(e, 'trigger', integration, trigger)}
                    onClick={() => integration.isConnected && onAddNode('trigger', integration, trigger)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">{trigger.name}</h4>
                        <p className="text-xs text-gray-500 mt-1">{trigger.description}</p>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </div>
                    {!integration.isConnected && (
                      <div className="mt-2 text-xs text-yellow-600">
                        Connect {integration.name} to use this trigger
                      </div>
                    )}
                  </div>
                ))}

                {activeTab === 'actions' && integration.actions.map((action) => (
                  <div
                    key={action.id}
                    className="p-3 mx-4 mb-2 bg-white rounded border border-gray-200 cursor-move hover:shadow-sm transition-shadow"
                    draggable={integration.isConnected}
                    onDragStart={(e) => handleDragStart(e, 'action', integration, action)}
                    onClick={() => integration.isConnected && onAddNode('action', integration, action)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">{action.name}</h4>
                        <p className="text-xs text-gray-500 mt-1">{action.description}</p>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400" />
                    </div>
                    {!integration.isConnected && (
                      <div className="mt-2 text-xs text-yellow-600">
                        Connect {integration.name} to use this action
                      </div>
                    )}
                  </div>
                ))}

                {((activeTab === 'triggers' && integration.triggers.length === 0) ||
                  (activeTab === 'actions' && integration.actions.length === 0)) && (
                  <div className="p-4 text-center text-gray-500 text-sm">
                    No {activeTab} available for {integration.name}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {filteredIntegrations.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <Filter className="w-8 h-8 mx-auto mb-2 text-gray-300" />
            <p>No integrations found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
};