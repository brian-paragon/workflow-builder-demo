import React, { useCallback, useRef, useState } from 'react';
import ReactFlow, {
  Node,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
  ReactFlowProvider,
  ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { Sidebar } from './Sidebar';
import { TriggerNode } from './TriggerNode';
import { ActionNode } from './ActionNode';
import { Integration, TriggerTemplate, ActionTemplate, TriggerData, ActionData } from '../types/workflow';
import { v4 as uuidv4 } from 'uuid';
import { paragon } from '@useparagon/connect';

const nodeTypes = {
  triggerNode: TriggerNode,
  actionNode: ActionNode,
};

interface WorkflowBuilderProps {
  onConnectIntegration: (integrationType: string) => void;
}

export const WorkflowBuilder: React.FC<WorkflowBuilderProps> = ({ onConnectIntegration }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  const onConnect = useCallback((params: Connection) => {
    setEdges((eds) => addEdge(params, eds));
  }, [setEdges]);

  const onInit = useCallback((instance: ReactFlowInstance) => {
    setReactFlowInstance(instance);
  }, []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      if (!reactFlowBounds || !reactFlowInstance) return;

      const data = event.dataTransfer.getData('application/reactflow');
      if (!data) return;

      const { type, integration, template } = JSON.parse(data);

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const newNode = createNode(type, integration, template, position);
      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const createNode = (
    type: 'trigger' | 'action',
    integration: Integration,
    template: TriggerTemplate | ActionTemplate,
    position: { x: number; y: number }
  ): Node => {
    const nodeId = uuidv4();
    
    if (type === 'trigger') {
      const triggerTemplate = template as TriggerTemplate;
      const triggerData: TriggerData = {
        label: triggerTemplate.name,
        integrationType: integration.type,
        integrationName: integration.name,
        description: triggerTemplate.description,
        icon: integration.icon,
        brandColor: integration.brandColor,
        isConfigured: false,
        triggerType: triggerTemplate.triggerType,
        conditions: [],
      };

      return {
        id: nodeId,
        type: 'triggerNode',
        position,
        data: triggerData,
      };
    } else {
      const actionTemplate = template as ActionTemplate;
      const actionData: ActionData = {
        label: actionTemplate.name,
        integrationType: integration.type,
        integrationName: integration.name,
        description: actionTemplate.description,
        icon: integration.icon,
        brandColor: integration.brandColor,
        isConfigured: false,
        actionId: actionTemplate.id,
        inputs: {},
        outputs: {},
      };

      return {
        id: nodeId,
        type: 'actionNode',
        position,
        data: actionData,
      };
    }
  };

  const onAddNode = useCallback((
    type: 'trigger' | 'action',
    integration: Integration,
    template: TriggerTemplate | ActionTemplate
  ) => {
    // Find a good position for the new node
    const position = {
      x: Math.max(100, nodes.length * 350),
      y: Math.max(100, Math.floor(nodes.length / 3) * 200),
    };

    const newNode = createNode(type, integration, template, position);
    setNodes((nds) => nds.concat(newNode));
  }, [nodes.length, setNodes]);

  const handleConnectIntegration = useCallback(async (integrationType: string) => {
    try {
      // Use Paragon SDK to connect the integration
      paragon.connect(integrationType, {
        onSuccess: (event, user) => {
          console.log('Integration connected successfully:', event);
          onConnectIntegration(integrationType);
        },
        onError: (error) => {
          console.error('Failed to connect integration:', error);
        }
      });
    } catch (error) {
      console.error('Failed to connect integration:', error);
      // You might want to show an error message to the user
    }
  }, [onConnectIntegration]);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar onAddNode={onAddNode} onConnectIntegration={handleConnectIntegration} />
      
      <div className="flex-1" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={onInit}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          className="bg-gray-50"
        >
          <Controls className="bg-white border border-gray-200 rounded-lg shadow-sm" />
          <Background 
            variant={BackgroundVariant.Dots} 
            gap={20} 
            size={1} 
            color="#e5e7eb"
          />
        </ReactFlow>
      </div>
    </div>
  );
};

// Wrapper component to provide ReactFlow context
export const WorkflowBuilderProvider: React.FC<WorkflowBuilderProps> = (props) => {
  return (
    <ReactFlowProvider>
      <WorkflowBuilder {...props} />
    </ReactFlowProvider>
  );
};