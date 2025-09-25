Location-Based Alerts System for Emergency Response - Minimal Prototype
Project Overview
The Location-Based Alerts System is a web-based platform designed to enhance emergency response management by leveraging mock location data to send targeted alerts to users in affected areas. It addresses delays in traditional emergency alerts by simulating real-time detection, notification, and coordination. Built as a prototype for urban environments, it allows users to report incidents, receive location-specific warnings, and enables responders to monitor and dispatch resources via a centralized dashboard.
How It Works

User Registration and Location Permission: Users (public, responders) register and "grant" mock location access (simulated via context state).
Incident Reporting: Users submit mock incident reports (e.g., fire, flood) with simulated location data.
Alert Generation: The system processes reports and generates alerts for "nearby" users based on mock GIS logic.
Notification Dissemination: Simulated push notifications (UI toasts) deliver alerts with safety instructions.
Responder Coordination: Responders view a dashboard with mock incident maps, dispatch "resources," and update statuses.
User Experience: A modern dashboard provides instant access to alerts and reports, with no real-time updates required for the MVP.

This MVP prioritizes speed and simplicity using mock data (no database or real-time APIs/hooks) to enable rapid development and deployment within minutes. The focus is on core functionality and a sleek UI, avoiding complex backend integrations.
Folder Structure
├── /app                  # Next.js app directory (App Router)
│   ├── /components       # Reusable UI components (e.g., AlertCard, IncidentForm, AuthCheck)
│   ├── /dashboard        # Responder dashboard page
│   ├── /login            # Login page
│   ├── /alerts           # User alerts view page
│   └── layout.tsx        # Root layout with AppProvider
├── /context              # Global state management
│   └── AppContext.tsx    # Central context for auth and mock data
├── /lib                  # Utilities and mock data
│   └── /mockData         # Mock data (users, incidents, alerts)
│   └── /utils            # Helper functions (e.g., validation, mock location simulation)
├── /public               # Static assets (e.g., maps thumbnails, icons)
├── next.config.js        # Next.js config
├── tailwind.config.js    # Tailwind CSS config (pre-configured)
└── README.md             # This file

Key Files and Their Purpose

lib/mockData:
users.js: Mock users { id: String, email: String, password: String (plain for MVP), role: String ('user'|'responder'|'admin'), name: String, location: { lat: Number, lng: Number } }.
incidents.js: Mock incidents { id: String, type: String ('fire'|'flood'), location: { lat: Number, lng: Number }, description: String, reportedAt: Date }.
alerts.js: Mock alerts { id: String, incidentId: String, message: String, safetyInstructions: String, affectedUsers: Array of userIds }.


context/AppContext.tsx: Manages global state (auth, mock data). Wraps app in layout.tsx to spread state via useApp hook. No real-time updates; uses static mock data.
components/AuthCheck.tsx: Protects routes (e.g., dashboard, alerts) by checking auth via context.
components/: UI components like AlertCard.tsx (display alert), IncidentForm.tsx (report incident), and DashboardMap.tsx (mock GIS view).

MVP Development Plan (Waterfall Methodology)
The MVP is built in sequential phases for rapid delivery, emphasizing speed and mock data to ship within minutes. No real-time hooks or APIs are needed; all data is static and in-memory. This plan is designed for an AI (e.g., Grok) or developers to execute quickly. Use Git for version control, with commits per sub-task.
Phase 1: Requirements Gathering

Define Requirements:
Core Needs: Simulate location-based alerts, incident reporting, and response coordination using mock GPS/GIS.
User Roles:
User: Report incidents, view alerts.
Responder: Monitor incidents, dispatch "resources."
Admin: Manage users, view reports.


MVP Features (Minimal, Core Only):
Authentication: Role-based login/signup/logout (mocked, no backend).
Incident Reporting: Users submit incidents to mock data.
Alert Generation: Compile incidents into alerts for "affected" users (mock proximity logic).
Notification: Simulate alerts with UI toasts.
Dashboard: Modern view for incident status, alerts, and reports.


Data: Static mock data in /lib/mockData (no MongoDB/Mongoose).
Tech Stack: Next.js App Router, Tailwind CSS, react-hot-toast (no bcrypt for MVP to speed up).


Output: Create requirements.md summarizing features, roles, and mock data structure.

Phase 2: System Design

Mock Data Structure (in /lib/mockData):
users.js: Array of 5 users (3 users, 1 responder, 1 admin), e.g., { id: "1", email: "user1@example.com", password: "pass123", role: "user", name: "Jane Doe", location: { lat: 9.05, lng: 7.49 } }.
incidents.js: Array of 3 incidents, e.g., { id: "1", type: "fire", location: { lat: 9.05, lng: 7.49 }, description: "Building fire", reportedAt: new Date() }.
alerts.js: Array of 2 alerts, e.g., { id: "1", incidentId: "1", message: "Fire Alert!", safetyInstructions: "Evacuate immediately", affectedUsers: ["1", "2"] }.


Design Mock Data Access:
No APIs; use context to access mock data directly.
Functions in AppContext.tsx to filter/retrieve data (e.g., getIncidents, generateAlert, getAlertsByUser).


Design UI Components and Pages:
Components:
AlertCard.tsx: Display alert details (bg-primary text-white).
IncidentForm.tsx: User input incidents (border-primary).
AuthCheck.tsx: Redirect unauthenticated users.
DashboardMap.tsx: Mock map view (static image with overlays, bg-primary).


Pages:
/login: Form for email/password (bg-background text-white).
/alerts: User alerts view.
/dashboard: Responder incident monitoring, admin reports.


Layout: Dark-themed dashboard with sidebar (bg-primary).


Color Scheme Integration:
Text: #ffffff (white) - Headings, labels (text-white).
Foreground: #152345 (dark blue-gray) - Inputs, cards (bg-[#152345], border-[#152345]).
CTA: #2563eb (blue) - Buttons (bg-[#2563eb] hover:bg-[#1d4ed8]).
Main Background: #111827 (dark gray) - Body (bg-[#111827]).
Update tailwind.config.js:module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#152345',
        cta: '#2563eb',
        background: '#111827',
      },
    },
  },
};




Output: Create design.md detailing mock data structure, component props, and page flows. Sketch wireframes for dashboard.

Phase 3: Implementation

Setup Project:
Run npx create-next-app@latest (App Router, TypeScript optional for speed).
Install deps: npm install react-hot-toast.
Configure Tailwind: Add color extensions as above.


Implement Mock Data:
Create /lib/mockData/users.js, incidents.js, alerts.js with sample data (as described).
Example users.js:export const mockUsers = [
  { id: "1", email: "user1@example.com", password: "pass123", role: "user", name: "Jane Doe", location: { lat: 9.05, lng: 7.49 } },
  { id: "2", email: "responder1@example.com", password: "pass123", role: "responder", name: "Responder One", location: { lat: 9.06, lng: 7.50 } },
  { id: "3", email: "admin@example.com", password: "pass123", role: "admin", name: "Admin", location: { lat: 9.07, lng: 7.51 } },
];




Implement Authentication:
Build AppContext.tsx:'use client';
import { createContext, useContext, useState } from 'react';
import { mockUsers, mockIncidents, mockAlerts } from '@/lib/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      return { success: true, user: foundUser };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => setUser(null);

  const reportIncident = (incidentData) => mockIncidents.push(incidentData);
  const getIncidents = () => mockIncidents;
  const generateAlert = (incidentId) => {
    const alert = {
      id: mockAlerts.length + 1 + "",
      incidentId,
      message: "Emergency Alert!",
      safetyInstructions: "Evacuate area",
      affectedUsers: mockUsers.map(u => u.id), // Mock all affected
    };
    mockAlerts.push(alert);
    return alert;
  };
  const getAlertsByUser = (userId) => mockAlerts.filter(a => a.affectedUsers.includes(userId));
  const getReport = () => mockAlerts;

  return (
    <AppContext.Provider value={{ user, login, logout, reportIncident, getIncidents, generateAlert, getAlertsByUser, getReport }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}


Build /login page: Form with email/password inputs (border-primary text-white), submit button (bg-cta).
Add AuthCheck.tsx: Redirect unauthenticated users to /login.


Implement Incident Reporting:
Build IncidentForm.tsx: Form for incident type/location/description (bg-primary border-primary).
Use reportIncident from context to update mock data.
Add to /dashboard: User/responder section with form.


Implement Alert Generation:
Build AlertCard.tsx: Display alert details (bg-primary text-white).
Use generateAlert from context.
Build /alerts: User view with alert list.


Implement Reporting:
Build ReportViewer.tsx: Admin view for reports (bg-primary).
Use getReport from context.
Add to /dashboard: Admin buttons (bg-cta) for reports.


Implement Notifications:
Use react-hot-toast: Show toasts for actions (e.g., "Incident Reported", styled with bg-cta text-white).


Polish UI:
Apply color scheme: Body bg-background text-white, cards bg-primary, buttons bg-cta.
Dashboard: Sidebar (bg-primary text-white), grid (grid-cols-1 md:grid-cols-3 gap-4), hover effects (hover:scale-105).



Phase 4: Testing

Unit Testing: Test context functions (e.g., login, generateAlert) with Jest.
UI Testing: Browser tests: Login as user (report incident, view alert), responder (view incidents), admin (view report). Verify mock data updates.
Error Handling: Show toasts for errors (e.g., "Invalid Login").
Security: Role-based access (e.g., users can't view reports).
Output: Fix bugs, create tests.md for coverage.

Phase 5: Deployment

Deploy to Vercel: Connect Git, deploy without env vars (mock data).
Test live site: Ensure UI and mock data work.
Prep demo: Use mock data for pilot testing.

UI/UX Design Details

Modern Dashboard Focus: The /dashboard is a cool, modern interface with a dark theme (bg-background). Features:
Sidebar (bg-primary text-white): Links to incidents, alerts, reports.
Grid cards (bg-primary text-white shadow-md rounded-lg): Show incident status, alert summaries.
CTA buttons (bg-cta hover:bg-[#1d4ed8] text-white): For actions like "Generate Alert".


Color Scheme: #ffffff (text), #152345 (cards/inputs), #2563eb (CTA), #111827 (background).
Best Practices: Responsive (md:grid-cols-3), loading states (animate-spin), error toasts.

Goal
Build a secure, automated alerts system with a modern dashboard, shippable in minutes using mock data. No real-time APIs/hooks, prioritizing speed for a functional MVP.
For questions, reference the project document. Contribute via PRs.