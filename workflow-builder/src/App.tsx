import React, { useEffect } from 'react';
import { WorkflowBuilderProvider } from './components/WorkflowBuilder';
import { useParagonAuth } from './hooks/useParagonAuth';
import { integrations } from './data/integrations';
import { Loader2, AlertCircle } from 'lucide-react';

function App() {
  const { 
    user, 
    isLoading, 
    connectedIntegrations, 
    connectIntegration, 
    isIntegrationConnected 
  } = useParagonAuth();

  // Update integration connection status in our local data
  useEffect(() => {
    integrations.forEach(integration => {
      integration.isConnected = isIntegrationConnected(integration.type);
    });
  }, [connectedIntegrations, isIntegrationConnected]);

  const handleConnectIntegration = async (integrationType: string) => {
    await connectIntegration(integrationType);
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading workflow builder...</p>
        </div>
      </div>
    );
  }

  if (!user.authenticated) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto p-8">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-500" />
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Authentication Required</h1>
          <p className="text-gray-600 mb-6">
            Please configure your Paragon credentials in the useParagonAuth hook to get started.
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-left">
            <h3 className="font-medium text-yellow-800 mb-2">Setup Instructions:</h3>
            <ol className="list-decimal list-inside text-sm text-yellow-700 space-y-1">
              <li>Get your Project ID from Paragon dashboard</li>
              <li>Generate a User Token (see Paragon docs)</li>
              <li>Update PARAGON_PROJECT_ID and PARAGON_USER_TOKEN in useParagonAuth.ts</li>
              <li>Refresh the page</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App h-screen">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Workflow Builder</h1>
            <p className="text-sm text-gray-500">Build automated workflows with your favorite tools</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              Connected: {connectedIntegrations.length} integration{connectedIntegrations.length !== 1 ? 's' : ''}
            </div>
            <div className="w-2 h-2 bg-green-400 rounded-full" />
          </div>
        </div>
      </header>
      
      <main className="h-[calc(100vh-80px)]">
        <WorkflowBuilderProvider onConnectIntegration={handleConnectIntegration} />
      </main>
    </div>
  );
}

export default App;
