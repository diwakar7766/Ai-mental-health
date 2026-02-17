import React from 'react';
import { Card, Button } from 'react-bootstrap';

const PremiumCareConnectCard = ({ onConnect, isPremium }) => (
  <Card className="premium-care-card">
    <Card.Body>
      <Card.Title>
        Premium Care Connect <span className="premium-badge">Premium</span>
      </Card.Title>
      <Card.Text>
        Connect with verified mental health hospitals & psychologists across India.
      </Card.Text>
      <Button variant="primary" onClick={onConnect} disabled={!isPremium}>
        {isPremium ? 'Connect Now' : 'Upgrade to Premium'}
      </Button>
    </Card.Body>
  </Card>
);

export default PremiumCareConnectCard;
