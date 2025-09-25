'use client';

import { useApp } from '@/context/AppContext';
import { formatDate, isRecent } from '@/lib/utils/dateUtils';

export default function ReportViewer() {
  const { getAllAlerts, getIncidents, getUserById } = useApp();
  
  const alerts = getAllAlerts();
  const incidents = getIncidents();
  
  return (
    <div className="bg-primary rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-gray-800 text-white">
        <h2 className="text-xl font-bold">System Reports</h2>
        <p className="text-sm opacity-70">Administrative view of all system activity</p>
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Alert Summary</h3>
        
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-800 text-white">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b border-gray-700 text-left">ID</th>
                <th className="py-2 px-4 border-b border-gray-700 text-left">Incident Type</th>
                <th className="py-2 px-4 border-b border-gray-700 text-left">Created</th>
                <th className="py-2 px-4 border-b border-gray-700 text-left">Affected Users</th>
                <th className="py-2 px-4 border-b border-gray-700 text-left">Message</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map(alert => {
                const incident = incidents.find(inc => inc.id === alert.incidentId);
                return (
                  <tr key={alert.id} className="hover:bg-gray-700">
                    <td className="py-2 px-4 border-b border-gray-700">{alert.id}</td>
                    <td className="py-2 px-4 border-b border-gray-700">{incident?.type || 'Unknown'}</td>
                    <td className="py-2 px-4 border-b border-gray-700">
                      <span className="flex items-center">
                        {isRecent(alert.createdAt) && (
                          <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></span>
                        )}
                        {formatDate(alert.createdAt)}
                      </span>
                    </td>
                    <td className="py-2 px-4 border-b border-gray-700">
                      {alert.affectedUsers.length}
                    </td>
                    <td className="py-2 px-4 border-b border-gray-700 truncate max-w-xs">
                      {alert.message}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <h3 className="text-lg font-semibold text-white mt-8 mb-4">Incident Details</h3>
        
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-800 text-white">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b border-gray-700 text-left">ID</th>
                <th className="py-2 px-4 border-b border-gray-700 text-left">Type</th>
                <th className="py-2 px-4 border-b border-gray-700 text-left">Reported By</th>
                <th className="py-2 px-4 border-b border-gray-700 text-left">Reported At</th>
                <th className="py-2 px-4 border-b border-gray-700 text-left">Status</th>
                <th className="py-2 px-4 border-b border-gray-700 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map(incident => {
                const reporter = getUserById(incident.reportedBy);
                return (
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
                    <td className="py-2 px-4 border-b border-gray-700">{reporter?.name || 'Unknown'}</td>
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
                    <td className="py-2 px-4 border-b border-gray-700 truncate max-w-xs">
                      {incident.description}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
