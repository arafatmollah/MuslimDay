import { Mosque, SAMPLE_MOSQUES } from '../types/mosque';

/**
 * Calculates distance between two coordinates in kilometers using Haversine formula.
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(1));
}

export const MosqueService = {
  calculateDistance,

  getNearbyMosques(
    userLat: number,
    userLon: number,
    query: string = '',
    mosques: Mosque[] = SAMPLE_MOSQUES
  ): Mosque[] {
    const listWithDistance = mosques.map((m) => ({
      ...m,
      distanceKm: calculateDistance(userLat, userLon, m.latitude, m.longitude),
    }));

    // Sort by distance ascending
    listWithDistance.sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0));

    if (!query.trim()) {
      return listWithDistance;
    }

    const q = query.toLowerCase().trim();
    return listWithDistance.filter(
      (m) =>
        m.nameBn.toLowerCase().includes(q) ||
        m.nameEn.toLowerCase().includes(q) ||
        m.addressBn.toLowerCase().includes(q) ||
        m.addressEn.toLowerCase().includes(q)
    );
  },
};
