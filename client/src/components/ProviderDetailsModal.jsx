import React, { useEffect, useState } from 'react';
import { Modal, Button } from 'react-bootstrap';

const ProviderDetailsModal = ({ show, onHide, provider }) => {
  if (!provider) return null;
  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>{provider.name} <span className="text-xs ml-2">({provider.type})</span></Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="mb-3">
          <strong>Specialties:</strong> {provider.specialties?.join(', ')}
        </div>
        <div className="mb-3">
          <strong>Location:</strong> {provider.city}, {provider.state}
        </div>
        <div className="mb-3">
          <strong>Full Address:</strong> {provider.district ? `${provider.district}, ` : ''}{provider.city}, {provider.state}
        </div>
        <div className="mb-3">
          <strong>Contact:</strong> {provider.contactInfo}
        </div>
        <div className="mb-3">
          <strong>Services:</strong> {provider.services?.join(', ')}
        </div>
        <div className="mb-3">
          <strong>Map Location:</strong><br />
          <iframe
            title="Map"
            width="100%"
            height="250"
            frameBorder="0"
            style={{ border: 0 }}
            src={`https://www.google.com/maps?q=${encodeURIComponent(provider.city + ', ' + provider.state)}&output=embed`}
            allowFullScreen
          ></iframe>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ProviderDetailsModal;
