// Mock alerts data
export const mockAlerts = [
  { 
    id: "1", 
    incidentId: "1", 
    message: "Fire Alert: Building fire reported in downtown area", 
    safetyInstructions: "Evacuate immediately. Move away from the affected building and follow emergency personnel instructions.", 
    affectedUsers: ["1", "2", "3"],
    createdAt: new Date("2025-09-24T15:35:00")
  },
  { 
    id: "2", 
    incidentId: "2", 
    message: "Flood Alert: Flash flooding in residential area", 
    safetyInstructions: "Move to higher ground. Avoid walking or driving through flood waters.", 
    affectedUsers: ["1", "2"],
    createdAt: new Date("2025-09-24T16:50:00")
  }
];
