'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import AuthCheck from '../components/AuthCheck';
import AlertCard from '../components/AlertCard';
import IncidentForm from '../components/IncidentForm';
import Navigation from '../components/Navigation';

export default function AlertsPage() {
  const { user, getAlertsByUser } = useApp();
  const router = useRouter();
  const [showReportForm, setShowReportForm] = useState(false);

  if (!user) {
    return null; // AuthCheck will handle redirect
  }

  const userAlerts = getAlertsByUser(user.id);

  return (
    <AuthCheck allowedRoles={['user', 'responder', 'admin']}>
      <div className="min-h-screen bg-background">
        <Navigation />

        <main className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-primary p-6 rounded-lg shadow-md mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">Your Alerts</h2>
                  <span className="bg-cta text-white text-xs px-3 py-1 rounded-full">
                    {userAlerts.length} Alert{userAlerts.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {userAlerts.length === 0 ? (
                  <div className="bg-gray-800 text-gray-300 p-4 rounded-md text-center">
                    No alerts for your location at this time.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userAlerts.map((alert) => (
                      <AlertCard key={alert.id} alertId={alert.id} />
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-primary p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">Your Location</h2>
                  <span className="text-gray-300 text-sm">
                    Lat: {user.location.lat.toFixed(4)}, Lng: {user.location.lng.toFixed(4)}
                  </span>
                </div>

                <div className="bg-gray-800 h-64 rounded-md flex items-center justify-center">
                  <p className="text-gray-400">Map Visualization (Mock)</p>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-primary p-6 rounded-lg shadow-md mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-white">Report Incident</h2>
                  <button
                    onClick={() => setShowReportForm(!showReportForm)}
                    className="bg-cta hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm"
                  >
                    {showReportForm ? 'Hide Form' : 'Show Form'}
                  </button>
                </div>

                {showReportForm ? (
                  <IncidentForm />
                ) : (
                  <div className="bg-gray-800 p-4 rounded-md text-center text-gray-300">
                    <p>Click "Show Form" to report a new emergency incident in your area.</p>
                  </div>
                )}
              </div>

              <div className="bg-primary p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-white mb-4">Safety Tips</h2>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <span className="bg-red-500 text-white p-1 rounded-full mr-2 text-xs">1</span>
                    <span>Stay calm and follow emergency instructions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-red-500 text-white p-1 rounded-full mr-2 text-xs">2</span>
                    <span>Keep emergency contacts easily accessible</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-red-500 text-white p-1 rounded-full mr-2 text-xs">3</span>
                    <span>Have an emergency kit prepared</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-red-500 text-white p-1 rounded-full mr-2 text-xs">4</span>
                    <span>Know evacuation routes from your location</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-red-500 text-white p-1 rounded-full mr-2 text-xs">5</span>
                    <span>Report suspicious activity immediately</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </AuthCheck>
  );
}
