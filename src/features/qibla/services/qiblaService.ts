export const KAABA_COORDINATES = {
  latitude: 21.422487,
  longitude: 39.826206,
};

/**
 * Calculates the Qibla bearing (direction towards Kaaba from true North in degrees: 0° - 360°).
 */
export function calculateQiblaBearing(userLat: number, userLon: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const toDeg = (rad: number) => (rad * 180) / Math.PI;

  const phi1 = toRad(userLat);
  const phi2 = toRad(KAABA_COORDINATES.latitude);
  const deltaLambda = toRad(KAABA_COORDINATES.longitude - userLon);

  const y = Math.sin(deltaLambda);
  const x =
    Math.cos(phi1) * Math.tan(phi2) -
    Math.sin(phi1) * Math.cos(deltaLambda);

  let qibla = toDeg(Math.atan2(y, x));
  // Normalize to 0-360 degrees
  qibla = (qibla + 360) % 360;

  return parseFloat(qibla.toFixed(1));
}

/**
 * Calculates Great Circle distance to Makkah in kilometers.
 */
export function calculateDistanceToMakkah(userLat: number, userLon: number): number {
  const R = 6371; // Earth radius in km
  const dLat = ((KAABA_COORDINATES.latitude - userLat) * Math.PI) / 180;
  const dLon = ((KAABA_COORDINATES.longitude - userLon) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((userLat * Math.PI) / 180) *
      Math.cos((KAABA_COORDINATES.latitude * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export const QiblaService = {
  calculateQiblaBearing,
  calculateDistanceToMakkah,
  KAABA_COORDINATES,
};
