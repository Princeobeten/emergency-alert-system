'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import toast from 'react-hot-toast';

export default function IncidentForm() {
  const { user, reportIncident } = useApp();
  const [formData, setFormData] = useState({
    type: 'fire',
    description: '',
    location: { lat: user?.location.lat || 0, lng: user?.location.lng || 0 },
    status: 'active',
    reportedBy: user?.id || ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'lat' || name === 'lng') {
      setFormData(prev => ({
        ...prev,
        location: {
          ...prev.location,
          [name]: parseFloat(value)
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('You must be logged in to report an incident');
      return;
    }
    
    try {
      reportIncident({
        type: formData.type,
        description: formData.description,
        location: formData.location,
        status: formData.status,
        reportedBy: user.id
      });
      
      toast.success('Incident reported successfully');
      
      // Reset form
      setFormData({
        type: 'fire',
        description: '',
        location: { lat: user.location.lat, lng: user.location.lng },
        status: 'active',
        reportedBy: user.id
      });
    } catch (error) {
      toast.error('Failed to report incident');
      console.error(error);
    }
  };

  return (
    <div className="bg-primary p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-white">Report an Incident</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="type" className="block text-sm font-medium text-white mb-1">
            Incident Type
          </label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full p-2 bg-gray-800 border border-gray-700 rounded-md text-white"
            required
          >
            <option value="fire">Fire</option>
            <option value="flood">Flood</option>
            <option value="medical">Medical Emergency</option>
            <option value="crime">Crime</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div className="mb-4">
          <label htmlFor="description" className="block text-sm font-medium text-white mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="w-full p-2 bg-gray-800 border border-gray-700 rounded-md text-white"
            placeholder="Describe the incident..."
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="lat" className="block text-sm font-medium text-white mb-1">
              Latitude
            </label>
            <input
              type="number"
              step="0.0001"
              id="lat"
              name="lat"
              value={formData.location.lat}
              onChange={handleChange}
              className="w-full p-2 bg-gray-800 border border-gray-700 rounded-md text-white"
              required
            />
          </div>
          <div>
            <label htmlFor="lng" className="block text-sm font-medium text-white mb-1">
              Longitude
            </label>
            <input
              type="number"
              step="0.0001"
              id="lng"
              name="lng"
              value={formData.location.lng}
              onChange={handleChange}
              className="w-full p-2 bg-gray-800 border border-gray-700 rounded-md text-white"
              required
            />
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-cta hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
        >
          Report Incident
        </button>
      </form>
    </div>
  );
}
