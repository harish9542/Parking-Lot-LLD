import React from 'react';

const ParkingSpot = ({ spot, onSelect }) => {
  return (
    <div className={`parking-spot ${spot.isOccupied ? 'occupied' : ''}`} onClick={() => onSelect(spot.id)}>
      <span>Spot {spot.id}</span>
      <span>{spot.isOccupied ? `Occupied by ${spot.vehicle.plate}` : 'Available'}</span>
    </div>
  );
};

export default ParkingSpot;
