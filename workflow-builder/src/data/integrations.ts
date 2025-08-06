import { Integration } from '../types/workflow';

export const integrations: Integration[] = [
  {
    type: 'hubspot',
    name: 'HubSpot',
    brandColor: '#F67600',
    icon: 'https://cdn.useparagon.com/2.35.0/dashboard/public/integrations/hubspot.svg',
    description: 'Sync records to HubSpot without duplicates',
    isConnected: false,
    triggers: [
      {
        id: 'contact_created',
        name: 'Contact Created',
        description: 'When a new contact is created',
        triggerType: 'record_created',
      },
      {
        id: 'deal_updated',
        name: 'Deal Updated',
        description: 'When a deal is updated',
        triggerType: 'record_updated',
      },
      {
        id: 'contact_matches_criteria',
        name: 'Contact Matches Criteria',
        description: 'When a contact matches filter criteria',
        triggerType: 'record_matches_criteria',
      },
    ],
    actions: [
      {
        id: 'create_contact',
        name: 'Create Contact',
        description: 'Create a new contact in HubSpot',
        inputs: [
          { key: 'email', label: 'Email', type: 'text', required: true, placeholder: 'contact@example.com' },
          { key: 'firstname', label: 'First Name', type: 'text', required: false, placeholder: 'John' },
          { key: 'lastname', label: 'Last Name', type: 'text', required: false, placeholder: 'Doe' },
          { key: 'company', label: 'Company', type: 'text', required: false, placeholder: 'Acme Corp' },
        ],
        outputs: [
          { key: 'contact_id', label: 'Contact ID', type: 'string' },
          { key: 'created_date', label: 'Created Date', type: 'date' },
        ],
      },
      {
        id: 'update_contact',
        name: 'Update Contact',
        description: 'Update an existing contact in HubSpot',
        inputs: [
          { key: 'contact_id', label: 'Contact ID', type: 'text', required: true, placeholder: '12345' },
          { key: 'properties', label: 'Properties to Update', type: 'text', required: true },
        ],
        outputs: [
          { key: 'updated_date', label: 'Updated Date', type: 'date' },
        ],
      },
    ],
  },
  {
    type: 'salesforce',
    name: 'Salesforce',
    brandColor: '#057ACF',
    icon: 'https://cdn.useparagon.com/2.35.0/dashboard/public/integrations/salesforce.svg',
    description: 'Sync data with Salesforce CRM',
    isConnected: false,
    triggers: [
      {
        id: 'lead_created',
        name: 'Lead Created',
        description: 'When a new lead is created',
        triggerType: 'record_created',
      },
      {
        id: 'opportunity_updated',
        name: 'Opportunity Updated',
        description: 'When an opportunity is updated',
        triggerType: 'record_updated',
      },
    ],
    actions: [
      {
        id: 'create_lead',
        name: 'Create Lead',
        description: 'Create a new lead in Salesforce',
        inputs: [
          { key: 'lastname', label: 'Last Name', type: 'text', required: true, placeholder: 'Doe' },
          { key: 'company', label: 'Company', type: 'text', required: true, placeholder: 'Acme Corp' },
          { key: 'email', label: 'Email', type: 'text', required: false, placeholder: 'lead@example.com' },
          { key: 'phone', label: 'Phone', type: 'text', required: false, placeholder: '+1234567890' },
        ],
        outputs: [
          { key: 'lead_id', label: 'Lead ID', type: 'string' },
          { key: 'created_date', label: 'Created Date', type: 'date' },
        ],
      },
    ],
  },
  {
    type: 'slack',
    name: 'Slack',
    brandColor: '#4A154B',
    icon: 'https://cdn.useparagon.com/2.35.0/dashboard/public/integrations/slack.svg',
    description: 'Send notifications to Slack',
    isConnected: false,
    triggers: [
      {
        id: 'message_posted',
        name: 'Message Posted',
        description: 'When a message is posted in a channel',
        triggerType: 'record_created',
      },
    ],
    actions: [
      {
        id: 'send_message',
        name: 'Send Message',
        description: 'Send a message to a Slack channel',
        inputs: [
          { key: 'channel', label: 'Channel', type: 'text', required: true, placeholder: '#general' },
          { key: 'text', label: 'Message', type: 'text', required: true, placeholder: 'Hello from workflow!' },
          { key: 'username', label: 'Bot Username', type: 'text', required: false, placeholder: 'Workflow Bot' },
        ],
        outputs: [
          { key: 'message_id', label: 'Message ID', type: 'string' },
          { key: 'timestamp', label: 'Timestamp', type: 'date' },
        ],
      },
      {
        id: 'send_dm',
        name: 'Send Direct Message',
        description: 'Send a direct message to a user',
        inputs: [
          { key: 'user', label: 'User', type: 'text', required: true, placeholder: '@john.doe' },
          { key: 'text', label: 'Message', type: 'text', required: true, placeholder: 'Hello!' },
        ],
        outputs: [
          { key: 'message_id', label: 'Message ID', type: 'string' },
        ],
      },
    ],
  },
  {
    type: 'jira',
    name: 'Jira',
    brandColor: '#0052CC',
    icon: 'https://cdn.useparagon.com/2.35.0/dashboard/public/integrations/jira.svg',
    description: 'Manage Jira tickets and projects',
    isConnected: false,
    triggers: [
      {
        id: 'issue_created',
        name: 'Issue Created',
        description: 'When a new issue is created',
        triggerType: 'record_created',
      },
      {
        id: 'issue_updated',
        name: 'Issue Updated',
        description: 'When an issue is updated',
        triggerType: 'record_updated',
      },
    ],
    actions: [
      {
        id: 'create_issue',
        name: 'Create Issue',
        description: 'Create a new issue in Jira',
        inputs: [
          { key: 'project', label: 'Project Key', type: 'text', required: true, placeholder: 'PROJ' },
          { key: 'summary', label: 'Summary', type: 'text', required: true, placeholder: 'Issue summary' },
          { key: 'description', label: 'Description', type: 'text', required: false },
          { 
            key: 'issuetype', 
            label: 'Issue Type', 
            type: 'select', 
            required: true,
            options: [
              { label: 'Bug', value: 'Bug' },
              { label: 'Task', value: 'Task' },
              { label: 'Story', value: 'Story' },
            ]
          },
        ],
        outputs: [
          { key: 'issue_id', label: 'Issue ID', type: 'string' },
          { key: 'issue_key', label: 'Issue Key', type: 'string' },
        ],
      },
    ],
  },
  {
    type: 'googledrive',
    name: 'Google Drive',
    brandColor: '#4285F4',
    icon: 'https://cdn.useparagon.com/2.35.0/dashboard/public/integrations/googledrive.svg',
    description: 'Manage files and folders in Google Drive',
    isConnected: false,
    triggers: [
      {
        id: 'file_created',
        name: 'File Created',
        description: 'When a new file is created',
        triggerType: 'record_created',
      },
    ],
    actions: [
      {
        id: 'create_folder',
        name: 'Create Folder',
        description: 'Create a new folder in Google Drive',
        inputs: [
          { key: 'name', label: 'Folder Name', type: 'text', required: true, placeholder: 'My Folder' },
          { key: 'parent_id', label: 'Parent Folder ID', type: 'text', required: false },
        ],
        outputs: [
          { key: 'folder_id', label: 'Folder ID', type: 'string' },
          { key: 'folder_url', label: 'Folder URL', type: 'string' },
        ],
      },
    ],
  },
];