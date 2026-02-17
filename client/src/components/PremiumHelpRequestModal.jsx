import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const PremiumHelpRequestModal = ({ show, onHide, onSubmit, states, cities, isPremium }) => {
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [issueType, setIssueType] = useState('');
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isPremium && consent) {
      onSubmit({ state, city, issueType, consent });
    }
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Premium Care Help Request</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group>
            <Form.Label>State</Form.Label>
            <Form.Control as="select" value={state} onChange={e => setState(e.target.value)}>
              <option value="">Select State</option>
              {states.map(s => <option key={s} value={s}>{s}</option>)}
            </Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>City</Form.Label>
            <Form.Control as="select" value={city} onChange={e => setCity(e.target.value)}>
              <option value="">Select City</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>Issue Type</Form.Label>
            <Form.Control as="select" value={issueType} onChange={e => setIssueType(e.target.value)}>
              <option value="">Select Issue</option>
              <option value="stress">Stress</option>
              <option value="anxiety">Anxiety</option>
              <option value="depression">Depression</option>
            </Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Check
              type="checkbox"
              label="I consent to share my details with matched providers."
              checked={consent}
              onChange={e => setConsent(e.target.checked)}
              required
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>Cancel</Button>
          <Button variant="primary" type="submit" disabled={!isPremium || !consent}>Submit</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default PremiumHelpRequestModal;
