'use client';

import { useApp } from '@/context/AppContext';
import toast from 'react-hot-toast';

export default function DashboardMap() {
  const { getIncidents, generateAlert } = useApp();
  const incidents = getIncidents();
  
  const handleGenerateAlert = (incidentId: string, incidentType: string) => {
    try {
      let message = '';
      let safetyInstructions = '';
      
      // Generate appropriate message and instructions based on incident type
      switch (incidentType) {
        case 'fire':
          message = 'Fire Alert: Fire reported in your area';
          safetyInstructions = 'Evacuate immediately. Move away from the affected building and follow emergency personnel instructions.';
          break;
        case 'flood':
          message = 'Flood Alert: Flooding reported in your area';
          safetyInstructions = 'Move to higher ground. Avoid walking or driving through flood waters.';
          break;
        case 'medical':
          message = 'Medical Emergency Alert: Medical emergency reported nearby';
          safetyInstructions = 'Clear the area to allow emergency responders access. Offer assistance only if qualified.';
          break;
        case 'crime':
          message = 'Security Alert: Incident reported in your area';
          safetyInstructions = 'Stay indoors and lock doors. Report suspicious activity to authorities.';
          break;
        default:
          message = 'Emergency Alert: Incident reported in your area';
          safetyInstructions = 'Stay alert and follow instructions from emergency personnel.';
      }
      
      generateAlert(incidentId, message, safetyInstructions);
      toast.success('Alert generated and sent to affected users');
    } catch (error) {
      toast.error('Failed to generate alert');
      console.error(error);
    }
  };

  return (
    <div className="bg-primary rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-gray-800 text-white">
        <h2 className="text-xl font-bold">Incident Map</h2>
        <p className="text-sm opacity-70">Showing {incidents.length} active incidents</p>
      </div>
      
      <div className="p-6 relative bg-gray-900" style={{ height: '400px' }}>
        {/* Mock map background */}
        <div className="absolute inset-0 bg-gray-800 opacity-50 flex items-center justify-center">
          <p className="text-white text-opacity-50 text-lg">Map Visualization (Mock)</p>
        </div>
        
        {/* Incident markers */}
        <div className="relative z-10 h-full">
          {incidents.map((incident) => {
            // Calculate position based on lat/lng (mock positioning)
            const left = `${((incident.location.lng - 7.45) / 0.1) * 100}%`;
            const top = `${((9.1 - incident.location.lat) / 0.1) * 100}%`;
            
            return (
              <div
                key={incident.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left, top }}
              >
                <div className={`
                  w-4 h-4 rounded-full animate-pulse
                  ${incident.type === 'fire' ? 'bg-red-500' : 
                    incident.type === 'flood' ? 'bg-blue-500' : 
                    incident.type === 'medical' ? 'bg-green-500' : 'bg-yellow-500'}
                `}></div>
                
                <div className="absolute top-5 left-2 bg-gray-800 text-white text-xs p-2 rounded shadow-lg w-48">
                  <p className="font-bold">{incident.type.toUpperCase()}</p>
                  <p className="text-xs truncate">{incident.description}</p>
                  <p className="text-xs opacity-70">
                    {new Date(incident.reportedAt).toLocaleString()}
                  </p>
                  <button
                    onClick={() => handleGenerateAlert(incident.id, incident.type)}
                    className="mt-2 bg-cta hover:bg-blue-700 text-white text-xs py-1 px-2 rounded w-full"
                  >
                    Generate Alert
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
