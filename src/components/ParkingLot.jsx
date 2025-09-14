import React, { useState } from 'react';
import ParkingSpot from './ParkingSpot';
import Vehicle from './Vehicle';
import Ticket from './Ticket';

const initialSpots = Array.from({ length: 10 }, (_, i) => ({ id: i + 1, isOccupied: false, vehicle: null }));

const ParkingLot = () => {
  const [spots, setSpots] = useState(initialSpots);
  const [tickets, setTickets] = useState([]);
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [vehicleInput, setVehicleInput] = useState({ type: '', plate: '' });

  const handleSelectSpot = (id) => {
    setSelectedSpot(id);
  };

  const handleVehicleInput = (e) => {
    setVehicleInput({ ...vehicleInput, [e.target.name]: e.target.value });
  };

  const parkVehicle = () => {
    if (!selectedSpot || !vehicleInput.type || !vehicleInput.plate) return;
    setSpots(spots.map(spot =>
      spot.id === selectedSpot
        ? { ...spot, isOccupied: true, vehicle: { ...vehicleInput } }
        : spot
    ));
    const ticket = {
      id: tickets.length + 1,
      vehicle: { ...vehicleInput },
      spotId: selectedSpot,
      entryTime: new Date().toLocaleString(),
      exitTime: null
    };
    setTickets([...tickets, ticket]);
    setVehicleInput({ type: '', plate: '' });
    setSelectedSpot(null);
  };

  const removeVehicle = (id) => {
    setSpots(spots.map(spot =>
      spot.id === id
        ? { ...spot, isOccupied: false, vehicle: null }
        : spot
    ));
    setTickets(tickets.map(ticket =>
      ticket.spotId === id && !ticket.exitTime
        ? { ...ticket, exitTime: new Date().toLocaleString() }
        : ticket
    ));
  };

  return (
    <div className="parking-lot">
      <h2>Parking Lot</h2>
      <div className="spots-container">
        {spots.map(spot => (
          <ParkingSpot key={spot.id} spot={spot} onSelect={handleSelectSpot} />
        ))}
      </div>
      <div className="vehicle-form">
        <h3>Park Vehicle</h3>
        <input name="type" placeholder="Type" value={vehicleInput.type} onChange={handleVehicleInput} />
        <input name="plate" placeholder="Plate" value={vehicleInput.plate} onChange={handleVehicleInput} />
        <button onClick={parkVehicle} disabled={!selectedSpot}>Park</button>
      </div>
      <div className="tickets-list">
        <h3>Tickets</h3>
        {tickets.map(ticket => (
          <div key={ticket.id}>
            <Ticket ticket={ticket} />
            {!ticket.exitTime && (
              <button onClick={() => removeVehicle(ticket.spotId)}>Remove Vehicle</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParkingLot;
