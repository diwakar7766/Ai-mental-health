import React, { useState } from 'react';
import { Search, MapPin, Filter, Shield } from 'lucide-react';
import ProviderList from '../components/ProviderList';

const PremiumCareConnect = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [locationFilter, setLocationFilter] = useState('');
    const [specialtyFilter, setSpecialtyFilter] = useState('');

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-16 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6 border border-white/20">
                        <Shield className="w-5 h-5 text-yellow-400" />
                        <span className="text-sm font-medium text-yellow-100">Verified Premium Care</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
                        Find the Best Mental Health Care <br />
                        <span className="text-blue-200">Near You</span>
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                        Connect with top-rated hospitals and licensed psychologists across India.
                        Vetted for quality, trust, and patient care.
                    </p>

                    {/* Search Bar */}
                    <div className="bg-white p-4 rounded-2xl shadow-xl max-w-4xl mx-auto flex flex-col md:flex-row gap-4 text-gray-900">
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search doctors, hospitals..."
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex-1 relative">
                            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <select
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                                value={locationFilter}
                                onChange={(e) => setLocationFilter(e.target.value)}
                            >
                                <option value="">All Locations</option>
                                <option value="Delhi">Delhi NCR</option>
                                <option value="Mumbai">Mumbai</option>
                                <option value="Bangalore">Bangalore</option>
                                <option value="Chennai">Chennai</option>
                                <option value="Hyderabad">Hyderabad</option>
                                <option value="Kolkata">Kolkata</option>
                                <option value="Pune">Pune</option>
                            </select>
                        </div>
                        <div className="flex-1 relative">
                            <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <select
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                                value={specialtyFilter}
                                onChange={(e) => setSpecialtyFilter(e.target.value)}
                            >
                                <option value="">All Specialties</option>
                                <option value="Clinical Psychologist">Clinical Psychologist</option>
                                <option value="Psychiatrist">Psychiatrist</option>
                                <option value="Therapist">Therapist</option>
                                <option value="Counselor">Counselor</option>
                                <option value="Mental Health Hospital">Mental Health Hospital</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">Recommended Providers</h2>
                    <div className="text-sm text-gray-500">Showing verified premium providers</div>
                </div>

                <ProviderList
                    searchTerm={searchTerm}
                    location={locationFilter}
                    specialty={specialtyFilter}
                />
            </div>
        </div>
    );
};

export default PremiumCareConnect;
