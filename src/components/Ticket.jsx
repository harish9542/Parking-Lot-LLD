import React from 'react';

const Ticket = ({ ticket }) => {
  if (!ticket) return null;
  return (
    <div className="ticket-info">
      <span>Ticket ID: {ticket.id}</span>
      <span>Vehicle Plate: {ticket.vehicle.plate}</span>
      <span>Spot: {ticket.spotId}</span>
      <span>Entry Time: {ticket.entryTime}</span>
      {ticket.exitTime && <span>Exit Time: {ticket.exitTime}</span>}
    </div>
  );
};

export default Ticket;
