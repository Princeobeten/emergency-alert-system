// Mock incidents data
export const mockIncidents = [
  { 
    id: "1", 
    type: "fire", 
    location: { lat: 9.05, lng: 7.49 }, 
    description: "Building fire in downtown area", 
    reportedAt: new Date("2025-09-24T15:30:00"), 
    status: "active",
    reportedBy: "1"
  },
  { 
    id: "2", 
    type: "flood", 
    location: { lat: 9.06, lng: 7.48 }, 
    description: "Flash flooding in residential area", 
    reportedAt: new Date("2025-09-24T16:45:00"), 
    status: "active",
    reportedBy: "2"
  },
  { 
    id: "3", 
    type: "medical", 
    location: { lat: 9.04, lng: 7.50 }, 
    description: "Medical emergency at shopping mall", 
    reportedAt: new Date("2025-09-25T09:15:00"), 
    status: "resolved",
    reportedBy: "3"
  }
];
