'use client';

import { useApp } from '@/context/AppContext';
import { getRelativeTimeString, isRecent } from '@/lib/utils/dateUtils';

type AlertCardProps = {
  alertId: string;
};

export default function AlertCard({ alertId }: AlertCardProps) {
  const { getAllAlerts, getIncidentById } = useApp();
  
  const allAlerts = getAllAlerts();
  const alert = allAlerts.find(a => a.id === alertId);
  
  if (!alert) {
    return <div className="bg-red-500 text-white p-4 rounded-lg">Alert not found</div>;
  }
  
  const incident = getIncidentById(alert.incidentId);
  
  return (
    <div className="bg-primary text-white p-6 rounded-lg shadow-md mb-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold mb-2">{alert.message}</h3>
        <span className="bg-cta text-white text-xs px-2 py-1 rounded-full">
          {incident?.type || 'Unknown'}
        </span>
      </div>
      
      <div className="mb-4">
        <p className="text-sm opacity-80 flex items-center">
          {isRecent(alert.createdAt) && (
            <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></span>
          )}
          {getRelativeTimeString(alert.createdAt)}
        </p>
      </div>
      
      <div className="border-l-4 border-cta pl-3 mb-4">
        <h4 className="font-semibold mb-1">Safety Instructions:</h4>
        <p>{alert.safetyInstructions}</p>
      </div>
      
      {incident && (
        <div className="text-sm">
          <p><span className="font-semibold">Location:</span> {incident.location.lat.toFixed(4)}, {incident.location.lng.toFixed(4)}</p>
          <p className="mt-1"><span className="font-semibold">Description:</span> {incident.description}</p>
        </div>
      )}
    </div>
  );
}
