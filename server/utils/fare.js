// Fare calculation utility

// Base fare structure per vehicle type
const FARE_RATES = {
  sedan: { base: 50, perKm: 12 },
  suv: { base: 70, perKm: 15 },
  hatchback: { base: 40, perKm: 10 }
};

// Calculate fare based on distance and vehicle type
const calculateFare = (distance, vehicleType) => {
  const rate = FARE_RATES[vehicleType];
  
  if (!rate) {
    throw new Error('Invalid vehicle type');
  }
  
  const fare = rate.base + (distance * rate.perKm);
  return Math.round(fare * 100) / 100; // Round to 2 decimal places
};

// Get fare breakdown
const getFareBreakdown = (distance, vehicleType) => {
  const rate = FARE_RATES[vehicleType];
  
  if (!rate) {
    throw new Error('Invalid vehicle type');
  }
  
  return {
    baseFare: rate.base,
    perKmRate: rate.perKm,
    distance: distance,
    distanceFare: distance * rate.perKm,
    totalFare: calculateFare(distance, vehicleType)
  };
};

// Get all vehicle types with estimated fares
const getAllVehicleFares = (distance) => {
  return Object.keys(FARE_RATES).map(vehicleType => ({
    vehicleType,
    fare: calculateFare(distance, vehicleType),
    breakdown: getFareBreakdown(distance, vehicleType)
  }));
};

module.exports = {
  calculateFare,
  getFareBreakdown,
  getAllVehicleFares,
  FARE_RATES
};
