export interface WorkflowNode {
  id: string;
  type: 'trigger' | 'action';
  position: { x: number; y: number };
  data: NodeData;
}

export interface NodeData {
  label: string;
  integrationType: string;
  integrationName: string;
  description?: string;
  icon?: string;
  brandColor?: string;
  isConfigured?: boolean;
  config?: Record<string, any>;
}

export interface TriggerNode extends WorkflowNode {
  type: 'trigger';
  data: TriggerData;
}

export interface ActionNode extends WorkflowNode {
  type: 'action';
  data: ActionData;
}

export interface TriggerData extends NodeData {
  triggerType: 'record_created' | 'record_updated' | 'record_matches_criteria' | 'webhook' | 'schedule';
  conditions?: FilterCondition[];
}

export interface ActionData extends NodeData {
  actionId: string;
  inputs?: Record<string, any>;
  outputs?: Record<string, any>;
}

export interface FilterCondition {
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'greater_than' | 'less_than';
  value: string;
}

export interface Integration {
  type: string;
  name: string;
  brandColor: string;
  icon: string;
  description: string;
  isConnected: boolean;
  triggers: TriggerTemplate[];
  actions: ActionTemplate[];
}

export interface TriggerTemplate {
  id: string;
  name: string;
  description: string;
  triggerType: TriggerData['triggerType'];
  schema?: Record<string, any>;
}

export interface ActionTemplate {
  id: string;
  name: string;
  description: string;
  inputs: ActionInput[];
  outputs: ActionOutput[];
}

export interface ActionInput {
  key: string;
  label: string;
  type: 'text' | 'number' | 'boolean' | 'select' | 'multiselect';
  required: boolean;
  options?: { label: string; value: string }[];
  placeholder?: string;
}

export interface ActionOutput {
  key: string;
  label: string;
  type: string;
}

export interface WorkflowConnection {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  nodes: WorkflowNode[];
  edges: WorkflowConnection[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}