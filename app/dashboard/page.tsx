'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import AuthCheck from '../components/AuthCheck';
import DashboardMap from '../components/DashboardMap';
import ReportViewer from '../components/ReportViewer';
import Navigation from '../components/Navigation';
import { formatDate, isRecent } from '@/lib/utils/dateUtils';

export default function DashboardPage() {
  const { user, getIncidents } = useApp();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('incidents');

  if (!user) {
    return null; // AuthCheck will handle redirect
  }

  const incidents = getIncidents();
  const activeIncidents = incidents.filter(inc => inc.status === 'active');

  return (
    <AuthCheck allowedRoles={['responder', 'admin']}>
      <div className="min-h-screen bg-background flex">
        {/* Sidebar */}
        <aside className="w-64 bg-primary shadow-lg">
          <div className="p-6">
            <h1 className="text-xl font-bold text-white">Emergency Response</h1>
            <p className="text-sm text-gray-400 mt-1">Dashboard</p>
          </div>
          
          <div className="px-4 py-2">
            <div className="bg-gray-800 rounded-md p-3 mb-6">
              <p className="text-sm text-gray-400">Logged in as</p>
              <p className="text-white font-medium">{user.name}</p>
              <p className="text-xs text-gray-400">{user.role}</p>
            </div>
            
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('incidents')}
                className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                  activeTab === 'incidents' ? 'bg-cta text-white' : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <span className="mr-3">🔥</span>
                <span>Incidents</span>
              </button>
              
              {user.role === 'admin' && (
                <button
                  onClick={() => setActiveTab('reports')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'reports' ? 'bg-cta text-white' : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <span className="mr-3">📊</span>
                  <span>Reports</span>
                </button>
              )}
              
              <button
                onClick={() => router.push('/login')}
                className="w-full text-left px-4 py-2 rounded-md flex items-center text-gray-300 hover:bg-gray-800"
              >
                <span className="mr-3">🚪</span>
                <span>Sign Out</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-auto">
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">
                {activeTab === 'incidents' ? 'Incident Management' : 'System Reports'}
              </h1>
              <p className="text-gray-400">
                {activeTab === 'incidents' 
                  ? `${activeIncidents.length} active incidents requiring attention`
                  : 'Administrative overview of system activity'
                }
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="bg-gray-800 px-3 py-1 rounded-full flex items-center">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                <span className="text-white text-sm">System Online</span>
              </div>
              
              <button
                onClick={() => router.push('/alerts')}
                className="bg-cta hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                View Alerts
              </button>
            </div>
          </div>

          {activeTab === 'incidents' ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-primary p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold text-white mb-2">Active Incidents</h3>
                  <div className="flex items-end">
                    <span className="text-4xl font-bold text-white">{activeIncidents.length}</span>
                    <span className="ml-2 text-gray-400 text-sm">requiring response</span>
                  </div>
                </div>
                
                <div className="bg-primary p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold text-white mb-2">Response Time</h3>
                  <div className="flex items-end">
                    <span className="text-4xl font-bold text-white">4.2</span>
                    <span className="ml-2 text-gray-400 text-sm">minutes average</span>
                  </div>
                </div>
                
                <div className="bg-primary p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold text-white mb-2">Alerts Sent</h3>
                  <div className="flex items-end">
                    <span className="text-4xl font-bold text-white">12</span>
                    <span className="ml-2 text-gray-400 text-sm">in the last 24h</span>
                  </div>
                </div>
              </div>
              
              <DashboardMap />
              
              <div className="bg-primary p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-white mb-4">Recent Incidents</h3>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-gray-800 text-white">
                    <thead>
                      <tr>
                        <th className="py-2 px-4 border-b border-gray-700 text-left">ID</th>
                        <th className="py-2 px-4 border-b border-gray-700 text-left">Type</th>
                        <th className="py-2 px-4 border-b border-gray-700 text-left">Location</th>
                        <th className="py-2 px-4 border-b border-gray-700 text-left">Reported</th>
                        <th className="py-2 px-4 border-b border-gray-700 text-left">Status</th>
                        <th className="py-2 px-4 border-b border-gray-700 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {incidents.map(incident => (
                        <tr key={incident.id} className="hover:bg-gray-700">
                          <td className="py-2 px-4 border-b border-gray-700">{incident.id}</td>
                          <td className="py-2 px-4 border-b border-gray-700">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              incident.type === 'fire' ? 'bg-red-500' : 
                              incident.type === 'flood' ? 'bg-blue-500' : 
                              incident.type === 'medical' ? 'bg-green-500' : 'bg-yellow-500'
                            }`}>
                              {incident.type}
                            </span>
                          </td>
                          <td className="py-2 px-4 border-b border-gray-700">
                            {incident.location.lat.toFixed(4)}, {incident.location.lng.toFixed(4)}
                          </td>
                          <td className="py-2 px-4 border-b border-gray-700">
                            <span className="flex items-center">
                              {isRecent(incident.reportedAt) && (
                                <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></span>
                              )}
                              {formatDate(incident.reportedAt)}
                            </span>
                          </td>
                          <td className="py-2 px-4 border-b border-gray-700">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              incident.status === 'active' ? 'bg-red-500' : 'bg-green-500'
                            }`}>
                              {incident.status}
                            </span>
                          </td>
                          <td className="py-2 px-4 border-b border-gray-700">
                            <button className="bg-cta hover:bg-blue-700 text-white text-xs py-1 px-2 rounded">
                              Dispatch
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <ReportViewer />
          )}
        </main>
      </div>
    </AuthCheck>
  );
}
