import React, { useEffect, useState } from 'react';
import { Table, Button } from 'react-bootstrap';
import axios from 'axios';

const AdminProviderVerification = () => {
  const [pendingProviders, setPendingProviders] = useState([]);

  useEffect(() => {
    axios.get('/api/provider/pending')
      .then(res => setPendingProviders(res.data));
  }, []);

  const handleVerify = (id) => {
    axios.patch(`/api/provider/verify/${id}`)
      .then(() => setPendingProviders(pendingProviders.filter(p => p._id !== id)));
  };

  const handleReject = (id) => {
    // Optionally delete or mark as rejected
    setPendingProviders(pendingProviders.filter(p => p._id !== id));
  };

  if (!pendingProviders.length) return <div>No providers pending verification.</div>;

  return (
    <Table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Type</th>
          <th>Location</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {pendingProviders.map(p => (
          <tr key={p._id}>
            <td>{p.name}</td>
            <td>{p.type}</td>
            <td>{p.city}, {p.state}</td>
            <td>
              <Button variant="success" onClick={() => handleVerify(p._id)}>Approve</Button>{' '}
              <Button variant="danger" onClick={() => handleReject(p._id)}>Reject</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default AdminProviderVerification;
