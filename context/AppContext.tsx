'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { mockUsers as mockUsersData, mockIncidents, mockAlerts } from '@/lib/mockData';
import { getAffectedUsers } from '@/lib/utils/locationUtils';

// Define types
type User = {
  id: string;
  email: string;
  password: string;
  role: 'user' | 'responder' | 'admin';
  name: string;
  location: {
    lat: number;
    lng: number;
  };
};

type Incident = {
  id: string;
  type: string;
  location: {
    lat: number;
    lng: number;
  };
  description: string;
  reportedAt: Date;
  status: string;
  reportedBy: string;
};

type Alert = {
  id: string;
  incidentId: string;
  message: string;
  safetyInstructions: string;
  affectedUsers: string[];
  createdAt: Date;
};

type AppContextType = {
  user: User | null;
  login: (email: string, password: string) => { success: boolean; user?: User; error?: string };
  logout: () => void;
  reportIncident: (incidentData: Omit<Incident, 'id' | 'reportedAt'>) => Incident;
  getIncidents: () => Incident[];
  generateAlert: (incidentId: string, message: string, safetyInstructions: string) => Alert;
  getAlertsByUser: (userId: string) => Alert[];
  getAllAlerts: () => Alert[];
  getUserById: (userId: string) => User | undefined;
  getIncidentById: (incidentId: string) => Incident | undefined;
};

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [incidents, setIncidents] = useState<Incident[]>([...mockIncidents]);
  const [alerts, setAlerts] = useState<Alert[]>([...mockAlerts]);

  // Type-safe mock users data
  const mockUsers: User[] = mockUsersData.map(user => ({
    ...user,
    role: user.role as 'user' | 'responder' | 'admin'
  }));

  // Authentication functions
  const login = (email: string, password: string) => {
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      return { success: true, user: foundUser };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => setUser(null);

  // Incident management functions
  const reportIncident = (incidentData: Omit<Incident, 'id' | 'reportedAt'>) => {
    const newIncident = {
      ...incidentData,
      id: (incidents.length + 1).toString(),
      reportedAt: new Date(),
    };
    setIncidents(prev => [...prev, newIncident]);
    return newIncident;
  };

  const getIncidents = () => incidents;

  // Alert management functions
  const generateAlert = (incidentId: string, message: string, safetyInstructions: string) => {
    const incident = incidents.find(inc => inc.id === incidentId);
    if (!incident) throw new Error('Incident not found');

    // Use location utilities to find affected users within 2km radius
    const affectedUsers = getAffectedUsers(mockUsers, incident.location, 2);

    const newAlert = {
      id: (alerts.length + 1).toString(),
      incidentId,
      message,
      safetyInstructions,
      affectedUsers,
      createdAt: new Date(),
    };

    setAlerts(prev => [...prev, newAlert]);
    return newAlert;
  };

  const getAlertsByUser = (userId: string) => 
    alerts.filter(a => a.affectedUsers.includes(userId));

  const getAllAlerts = () => alerts;

  // Helper functions
  const getUserById = (userId: string) => 
    mockUsers.find(u => u.id === userId);

  const getIncidentById = (incidentId: string) => 
    incidents.find(inc => inc.id === incidentId);

  return (
    <AppContext.Provider 
      value={{ 
        user, 
        login, 
        logout, 
        reportIncident, 
        getIncidents, 
        generateAlert, 
        getAlertsByUser,
        getAllAlerts,
        getUserById,
        getIncidentById
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to use the context
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
