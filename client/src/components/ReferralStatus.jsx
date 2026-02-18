import React, { useEffect, useState } from 'react';
import { Table, Badge } from 'react-bootstrap';

const ReferralStatus = ({ referrals }) => {
  if (!referrals || !referrals.length) return <div>No referrals yet.</div>;
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Provider</th>
          <th>Issue</th>
          <th>Status</th>
          <th>City</th>
          <th>State</th>
        </tr>
      </thead>
      <tbody>
        {referrals.map(ref => (
          <tr key={ref._id}>
            <td>{ref.provider?.name}</td>
            <td>{ref.issueType}</td>
            <td>
              <Badge bg={
                ref.status === 'completed' ? 'success' :
                ref.status === 'booked' ? 'info' :
                ref.status === 'accepted' ? 'primary' :
                ref.status === 'declined' ? 'danger' : 'secondary'
              }>
                {ref.status}
              </Badge>
            </td>
            <td>{ref.city}</td>
            <td>{ref.state}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default ReferralStatus;
