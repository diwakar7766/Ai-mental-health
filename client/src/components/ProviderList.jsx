import React, { useEffect, useState } from 'react';
import { ListGroup, Button } from 'react-bootstrap';
import axios from 'axios';
import ProviderDetailsModal from './ProviderDetailsModal';


const ProviderList = ({ state, city, specialty, isPremium }) => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (isPremium) {
      let query = `?verified=true`;
      if (state) query += `&state=${state}`;
      if (city) query += `&city=${city}`;
      if (specialty) query += `&specialty=${specialty}`;

      axios.get(`/api/provider/verified${query}`)
        .then(res => {
          setProviders(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Error fetching providers:", err);
          setLoading(false);
        });
    }
  }, [state, city, specialty, isPremium]);

  if (!isPremium) return <div>Upgrade to Premium to view providers.</div>;
  if (loading) return <div>Loading providers...</div>;
  if (!providers.length) return <div>No providers found.</div>;

  const handleViewDetails = (provider) => {
    setSelectedProvider(provider);
    setShowModal(true);
  };

  return (
    <>
      <ListGroup className="space-y-4">
        {providers.map(p => (
          <ListGroup.Item key={p._id} className="border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex flex-col md:flex-row gap-4">
              {p.image && (
                <div className="w-full md:w-48 h-32 flex-shrink-0">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover rounded-md" />
                </div>
              )}
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="font-bold text-lg text-gray-900 mb-1">
                      {p.name}
                      {p.verified && <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Verified</span>}
                    </h5>
                    <div className="text-sm text-gray-500 mb-2 capitalize">{p.type} • {p.rating} ★</div>
                  </div>
                  <Button variant="outline-primary" size="sm" onClick={() => handleViewDetails(p)}>
                    View Details
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600">
                  <div>
                    <strong>Specialties:</strong> {p.specialties.join(', ')}
                  </div>
                  <div>
                    <strong>Location:</strong> {p.city}, {p.state}
                  </div>
                  <div>
                    <strong>Address:</strong> {p.address || (p.district ? p.district + ', ' : '') + p.city}
                  </div>
                  <div>
                    <strong>Contact:</strong> {p.contactInfo}
                  </div>
                </div>
              </div>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
      <ProviderDetailsModal show={showModal} onHide={() => setShowModal(false)} provider={selectedProvider} />
    </>
  );
};

export default ProviderList;
