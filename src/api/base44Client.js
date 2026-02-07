import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68eeb0cb1a0e2bf341b92a59", 
  requiresAuth: true // Ensure authentication is required for all operations
});
