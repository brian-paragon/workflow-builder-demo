# Workflow Builder

A modern workflow automation builder built with React, TypeScript, ReactFlow, and Paragon SDK. This application allows users to create visual workflows by connecting triggers and actions from various integrations like HubSpot, Salesforce, Slack, Jira, and more.

## Features

- 🎯 **Visual Workflow Builder**: Drag-and-drop interface using ReactFlow
- 🔌 **Multiple Integrations**: Support for HubSpot, Salesforce, Slack, Jira, Google Drive, and more
- 🔐 **Secure Authentication**: Paragon SDK integration for secure OAuth flows
- 📱 **Responsive Design**: Modern UI built with Tailwind CSS
- ⚡ **Real-time Updates**: Live integration status and workflow execution
- 🎨 **Customizable Nodes**: Branded trigger and action nodes with configuration status

## Screenshots

The application provides a clean, modern interface similar to popular automation tools:

- **Sidebar**: Browse and search available triggers and actions
- **Canvas**: Visual workflow builder with drag-and-drop functionality  
- **Node Configuration**: Detailed setup for triggers and actions
- **Integration Management**: Connect/disconnect integrations with OAuth

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Paragon account and credentials

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd workflow-builder
   npm install
   ```

2. **Configure Paragon credentials:**
   
   Edit `src/hooks/useParagonAuth.ts` and replace the placeholder values:
   ```typescript
   const PARAGON_PROJECT_ID = 'your-actual-project-id';
   const PARAGON_USER_TOKEN = 'your-actual-user-token';
   ```

   **Getting Paragon Credentials:**
   - Sign up at [Paragon](https://www.useparagon.com)
   - Create a new project
   - Copy your Project ID from the dashboard
   - Generate a User Token following the [Paragon authentication guide](https://docs.useparagon.com/getting-started/installing-the-connect-sdk)

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/           # React components
│   ├── ActionNode.tsx   # Custom action node for ReactFlow
│   ├── TriggerNode.tsx  # Custom trigger node for ReactFlow
│   ├── Sidebar.tsx      # Integration browser sidebar
│   └── WorkflowBuilder.tsx # Main workflow canvas
├── data/
│   └── integrations.ts  # Integration definitions and templates
├── hooks/
│   └── useParagonAuth.ts # Paragon authentication hook
├── types/
│   └── workflow.ts      # TypeScript type definitions
└── App.tsx              # Main application component
```

## Usage

### Creating a Workflow

1. **Select a Trigger**: Browse the sidebar and click on an integration to expand available triggers
2. **Connect Integration**: If not connected, click "Connect" to authenticate via Paragon
3. **Add Trigger**: Drag or click a trigger to add it to the canvas
4. **Add Actions**: Connect subsequent action nodes to create your workflow
5. **Configure Nodes**: Click the settings icon on each node to configure inputs and conditions

### Available Integrations

- **HubSpot**: Contact/deal triggers, create/update actions
- **Salesforce**: Lead/opportunity triggers, create lead actions  
- **Slack**: Message triggers, send message/DM actions
- **Jira**: Issue triggers, create issue actions
- **Google Drive**: File triggers, folder management actions

### Node Types

**Trigger Nodes** (Orange header):
- Start workflows based on events
- Support filtering conditions
- Single output connection

**Action Nodes** (Blue header):
- Perform operations when triggered  
- Accept input from previous nodes
- Can chain multiple actions

## Customization

### Adding New Integrations

1. **Update integration data** in `src/data/integrations.ts`:
   ```typescript
   {
     type: 'newintegration',
     name: 'New Integration',
     brandColor: '#FF6B6B',
     icon: 'https://example.com/icon.svg',
     description: 'Integration description',
     isConnected: false,
     triggers: [...],
     actions: [...]
   }
   ```

2. **Configure in Paragon dashboard**: Add the integration to your Paragon project

### Custom Node Styling

Modify the node components in `src/components/` to customize appearance:
- `TriggerNode.tsx`: Trigger node styling and layout
- `ActionNode.tsx`: Action node styling and layout

### Workflow Logic

Extend `src/components/WorkflowBuilder.tsx` to add:
- Custom validation rules
- Workflow execution logic
- Advanced node configuration
- Export/import functionality

## Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables

For production deployment, use environment variables instead of hardcoded credentials:

```typescript
const PARAGON_PROJECT_ID = process.env.REACT_APP_PARAGON_PROJECT_ID;
const PARAGON_USER_TOKEN = process.env.REACT_APP_PARAGON_USER_TOKEN;
```

## Security Considerations

⚠️ **Important**: This demo includes Paragon User Token generation in the frontend for simplicity. In production:

1. **Generate tokens server-side**: User tokens should be created by your backend
2. **Use JWT authentication**: Implement proper JWT signing with your private key
3. **Validate user sessions**: Ensure tokens are fresh and valid
4. **Follow Paragon security guidelines**: See [Paragon security docs](https://docs.useparagon.com/security)

## API Integration

### ActionKit Integration

This app is designed to work with Paragon's ActionKit for dynamic action discovery:

```typescript
// Example: Fetch available actions for an integration
const actions = await paragon.request('hubspot', '/actionkit/actions');
```

### Workflow Execution

Trigger workflows programmatically:

```typescript
// Example: Execute a workflow
await paragon.workflow('workflow-id', {
  body: { triggerData: {...} }
});
```

## Troubleshooting

### Common Issues

**Authentication Fails**: 
- Verify Project ID and User Token are correct
- Check browser console for detailed errors
- Ensure Paragon project is properly configured

**Integrations Not Loading**:
- Confirm integrations are enabled in Paragon dashboard
- Check network requests in developer tools
- Verify CORS settings if hosting elsewhere

**Drag & Drop Not Working**:
- Ensure ReactFlow is properly initialized
- Check for JavaScript errors in console
- Verify node data structure matches expected format

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`) 
5. Open a Pull Request

## Resources

- [Paragon Documentation](https://docs.useparagon.com/)
- [ReactFlow Documentation](https://reactflow.dev/)
- [ActionKit Overview](https://docs.useparagon.com/actionkit/overview)
- [Workflow Builder Tutorial](https://www.useparagon.com/learn/implement-a-workflow-builder-with-3rd-party-actions/)

## License

This project is licensed under the MIT License - see the LICENSE file for details.
