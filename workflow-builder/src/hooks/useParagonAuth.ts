import { useState, useEffect, useCallback } from 'react';
import { paragon } from '@useparagon/connect';

// TODO: Replace these with your actual Paragon credentials
const PARAGON_PROJECT_ID = 'your-project-id-here';
const PARAGON_USER_TOKEN = 'your-user-token-here';

interface ParagonUser {
  authenticated: boolean;
  userId?: string;
  integrations?: Record<string, any>;
}

export const useParagonAuth = () => {
  const [user, setUser] = useState<ParagonUser>({ authenticated: false });
  const [isLoading, setIsLoading] = useState(true);
  const [connectedIntegrations, setConnectedIntegrations] = useState<Set<string>>(new Set());

  const authenticate = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // In a real application, you should get the user token from your backend
      // This is just for demonstration purposes
      await paragon.authenticate(PARAGON_PROJECT_ID, PARAGON_USER_TOKEN);
      
      const currentUser = paragon.getUser();
      setUser(currentUser as ParagonUser);
      
      // Update connected integrations
      if (currentUser.authenticated && (currentUser as any).integrations) {
        const connected = new Set<string>();
        Object.entries((currentUser as any).integrations).forEach(([integrationType, integration]: [string, any]) => {
          if (integration && integration.enabled) {
            connected.add(integrationType);
          }
        });
        setConnectedIntegrations(connected);
      }
    } catch (error) {
      console.error('Failed to authenticate with Paragon:', error);
      setUser({ authenticated: false });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const connectIntegration = useCallback(async (integrationType: string) => {
    try {
      await paragon.connect(integrationType, {
        onSuccess: (event, user) => {
          console.log('Integration connected successfully:', event);
          setConnectedIntegrations(prev => new Set(prev).add(integrationType));
          setUser(user);
        },
        onError: (error) => {
          console.error('Failed to connect integration:', error);
        }
      });
    } catch (error) {
      console.error('Failed to initiate integration connection:', error);
    }
  }, []);

  const disconnectIntegration = useCallback(async (integrationType: string) => {
    try {
      await paragon.uninstallIntegration(integrationType);
      setConnectedIntegrations(prev => {
        const newSet = new Set(prev);
        newSet.delete(integrationType);
        return newSet;
      });
    } catch (error) {
      console.error('Failed to disconnect integration:', error);
    }
  }, []);

  const isIntegrationConnected = useCallback((integrationType: string) => {
    return connectedIntegrations.has(integrationType);
  }, [connectedIntegrations]);

  useEffect(() => {
    authenticate();
  }, [authenticate]);

  // Subscribe to integration events
  useEffect(() => {
    // For now, we'll handle integration status updates in the connect callbacks
    // rather than using global subscriptions to avoid TypeScript issues
  }, []);

  return {
    user,
    isLoading,
    connectedIntegrations: Array.from(connectedIntegrations),
    connectIntegration,
    disconnectIntegration,
    isIntegrationConnected,
    authenticate,
  };
};