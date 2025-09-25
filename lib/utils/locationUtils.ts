/**
 * Location utility functions for the Emergency Alert System
 */

type Coordinates = {
  lat: number;
  lng: number;
};

/**
 * Calculate the distance between two coordinates in kilometers using the Haversine formula
 */
export function calculateDistance(coord1: Coordinates, coord2: Coordinates): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(coord2.lat - coord1.lat);
  const dLng = toRadians(coord2.lng - coord1.lng);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(coord1.lat)) * Math.cos(toRadians(coord2.lat)) * 
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return distance;
}

/**
 * Convert degrees to radians
 */
function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Check if a user is within the affected radius of an incident
 */
export function isUserAffected(userLocation: Coordinates, incidentLocation: Coordinates, radiusKm: number = 2): boolean {
  const distance = calculateDistance(userLocation, incidentLocation);
  return distance <= radiusKm;
}

/**
 * Get a list of affected user IDs based on their proximity to an incident
 */
export function getAffectedUsers(
  users: Array<{ id: string; location: Coordinates }>,
  incidentLocation: Coordinates,
  radiusKm: number = 2
): string[] {
  return users
    .filter(user => isUserAffected(user.location, incidentLocation, radiusKm))
    .map(user => user.id);
}

/**
 * Generate a mock location within a certain radius of a given point
 */
export function generateMockLocation(centerLocation: Coordinates, maxDistanceKm: number = 1): Coordinates {
  // Convert max distance from km to degrees (rough approximation)
  const maxDegreesLat = maxDistanceKm / 111;
  const maxDegreesLng = maxDistanceKm / (111 * Math.cos(toRadians(centerLocation.lat)));
  
  // Generate random offsets
  const latOffset = (Math.random() * 2 - 1) * maxDegreesLat;
  const lngOffset = (Math.random() * 2 - 1) * maxDegreesLng;
  
  return {
    lat: centerLocation.lat + latOffset,
    lng: centerLocation.lng + lngOffset
  };
}
