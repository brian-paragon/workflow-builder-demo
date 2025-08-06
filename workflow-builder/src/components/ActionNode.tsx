import React from 'react';
import { Handle, Position } from 'reactflow';
import { ActionData } from '../types/workflow';
import { Settings, AlertCircle, Play } from 'lucide-react';

interface ActionNodeProps {
  data: ActionData;
  selected?: boolean;
}

export const ActionNode: React.FC<ActionNodeProps> = ({ data, selected }) => {
  return (
    <div className={`
      bg-white rounded-lg border-2 shadow-lg min-w-[280px] max-w-[320px]
      ${selected ? 'border-blue-500' : 'border-gray-200'}
    `}>
      {/* Input handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-gray-500 border-2 border-white"
      />

      {/* Header */}
      <div 
        className="px-4 py-3 rounded-t-lg text-white flex items-center justify-between"
        style={{ backgroundColor: data.brandColor || '#6B7280' }}
      >
        <div className="flex items-center space-x-2">
          {data.icon && (
            <img src={data.icon} alt={data.integrationName} className="w-5 h-5" />
          )}
          <span className="font-medium text-sm">Action</span>
        </div>
        {!data.isConfigured && (
          <AlertCircle className="w-4 h-4" />
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">{data.label}</h3>
            <p className="text-xs text-gray-600 mt-1">{data.integrationName}</p>
          </div>
          <button className="p-1 text-gray-400 hover:text-gray-600">
            <Settings className="w-4 h-4" />
          </button>
        </div>
        
        {data.description && (
          <p className="text-xs text-gray-500 mb-3">{data.description}</p>
        )}

        {/* Configuration status */}
        <div className="flex items-center space-x-2 text-xs">
          <div className={`w-2 h-2 rounded-full ${
            data.isConfigured ? 'bg-green-400' : 'bg-yellow-400'
          }`} />
          <span className={data.isConfigured ? 'text-green-600' : 'text-yellow-600'}>
            {data.isConfigured ? 'Configured' : 'Needs configuration'}
          </span>
        </div>

        {/* Action inputs preview */}
        {data.inputs && Object.keys(data.inputs).length > 0 && (
          <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
            <span className="text-gray-600">
              {Object.keys(data.inputs).length} input{Object.keys(data.inputs).length > 1 ? 's' : ''} configured
            </span>
          </div>
        )}

        {/* Test action button */}
        {data.isConfigured && (
          <button className="mt-3 w-full flex items-center justify-center space-x-2 py-2 px-3 bg-gray-100 hover:bg-gray-200 rounded text-xs text-gray-700 transition-colors">
            <Play className="w-3 h-3" />
            <span>Test Action</span>
          </button>
        )}
      </div>

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-blue-500 border-2 border-white"
      />
    </div>
  );
};