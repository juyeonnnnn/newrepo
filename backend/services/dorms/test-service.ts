// backend/services/dorms/test-service.ts

export async function getDormProjectName() {
  // This is a simple function to prove the backend code is reachable
  return {
    name: "NestUp System",
    status: "Backend Linked Successfully",
    timestamp: new Date().toISOString(),
  };
}