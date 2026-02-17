import React, { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';
import axios from 'axios';

const AdminReferralList = () => {
  const [referrals, setReferrals] = useState([]);

  useEffect(() => {
    axios.get('/api/referral/all')
      .then(res => setReferrals(res.data));
  }, []);

  if (!referrals.length) return <div>No referrals found.</div>;

  return (
    <Table>
      <thead>
        <tr>
          <th>User</th>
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
            <td>{ref.user}</td>
            <td>{ref.provider?.name}</td>
            <td>{ref.issueType}</td>
            <td>{ref.status}</td>
            <td>{ref.city}</td>
            <td>{ref.state}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default AdminReferralList;
