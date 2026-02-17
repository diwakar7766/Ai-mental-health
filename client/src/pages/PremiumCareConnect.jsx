import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup } from 'react-bootstrap';
import ProviderList from '../components/ProviderList';
import useAuthStore from '../store/authStore';
import { Navigate } from 'react-router-dom';

const PremiumCareConnect = () => {
    const { user, isAuthenticated } = useAuthStore();
    const [filters, setFilters] = useState({
        state: '',
        city: '',
        specialty: ''
    });

    if (!isAuthenticated) return <Navigate to="/login" />;
    if (user?.subscriptionTier !== 'premium') return <Navigate to="/pricing" />;

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    return (
        <div className="premium-care-page min-h-screen bg-gray-50 py-8">
            <Container>
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-indigo-900 mb-3">
                        Premium Care Connect <span className="text-yellow-500">★</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Connect with India's top-rated mental health hospitals and psychologists.
                        Exclusive access for our premium members.
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-indigo-100">
                    <h5 className="font-semibold text-gray-700 mb-4">Find Care Near You</h5>
                    <Row className="g-3">
                        <Col md={4}>
                            <Form.Control
                                type="text"
                                placeholder="Filter by State (e.g., Delhi)"
                                name="state"
                                value={filters.state}
                                onChange={handleChange}
                                className="bg-gray-50 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                            />
                        </Col>
                        <Col md={4}>
                            <Form.Control
                                type="text"
                                placeholder="Filter by City (e.g., New Delhi)"
                                name="city"
                                value={filters.city}
                                onChange={handleChange}
                                className="bg-gray-50 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                            />
                        </Col>
                        <Col md={4}>
                            <Form.Control
                                type="text"
                                placeholder="Filter by Specialty"
                                name="specialty"
                                value={filters.specialty}
                                onChange={handleChange}
                                className="bg-gray-50 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                            />
                        </Col>
                    </Row>
                </div>

                <ProviderList
                    state={filters.state}
                    city={filters.city}
                    specialty={filters.specialty}
                    isPremium={true}
                />
            </Container>
        </div>
    );
};

export default PremiumCareConnect;
