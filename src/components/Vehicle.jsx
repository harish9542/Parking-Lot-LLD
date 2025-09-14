import React from 'react';

const Vehicle = ({ vehicle }) => {
  if (!vehicle) return null;
  return (
    <div className="vehicle-info">
      <span>Type: {vehicle.type}</span>
      <span>Plate: {vehicle.plate}</span>
    </div>
  );
};

export default Vehicle;
