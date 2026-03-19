import React, { useState, useEffect } from 'react';
import { Star, MapPin, Phone, Globe, Calendar, Shield, BadgeCheck, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_PROVIDERS = [
  {
    id: 1,
    name: "Vihangas - Mental Health & Wellness",
    type: "Mental Health Hospital",
    location: "Bangalore",
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81897560?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    specialties: ["Psychiatry", "De-addiction", "Rehabilitation"],
    verified: true,
    available: true,
    address: "Whitefield, Bangalore, Karnataka",
    phone: "+91 80 1234 5678",
    website: "https://vihangas.com"
  },
  {
    id: 2,
    name: "Dr. Sameer Malhotra",
    type: "Psychiatrist",
    location: "Delhi",
    rating: 4.8,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    specialties: ["Depression", "Anxiety", "Bipolar Disorder"],
    verified: true,
    available: true,
    address: "Max Super Speciality Hospital, Saket, New Delhi",
    phone: "+91 11 2651 5050",
    website: "https://maxhealthcare.in"
  },
  {
    id: 3,
    name: "Mpower - The Centre",
    type: "Mental Health Clinic",
    location: "Mumbai",
    rating: 4.7,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    specialties: ["Child Psychology", "Therapy", "Stress Management"],
    verified: true,
    available: true,
    address: "Hughes Road, Mumbai, Maharashtra",
    phone: "+91 22 1234 5678",
    website: "https://mpowerminds.com"
  },
  {
    id: 4,
    name: "Dr. Anjali Chhabria",
    type: "Psychiatrist",
    location: "Mumbai",
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    specialties: ["Cognitive Therapy", "Family Counseling"],
    verified: true,
    available: false,
    address: "Juhu, Mumbai, Maharashtra",
    phone: "+91 22 9876 5432",
    website: "https://mindtemple.in"
  },
  {
    id: 5,
    name: "Cadabam's Hospitals",
    type: "Mental Health Hospital",
    location: "Bangalore",
    rating: 4.6,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    specialties: ["Addiction Recovery", "Dementia Care", "Psychiatric Rehabilitation"],
    verified: true,
    available: true,
    address: "Gulakamale, Bangalore, Karnataka",
    phone: "+91 80 4567 8901",
    website: "https://cadabams.org"
  },
  {
    id: 6,
    name: "Dr. Pratima Murthy",
    type: "Psychiatrist",
    location: "Bangalore",
    rating: 4.9,
    reviews: 180,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    specialties: ["Addiction Psychiatry", "Geriatric Psychiatry"],
    verified: true,
    available: true,
    address: "NIMHANS, Bangalore, Karnataka",
    phone: "+91 80 2699 5000",
    website: "https://nimhans.ac.in"
  },
  {
    id: 7,
    name: "Scarf Foundation",
    type: "Non-Profit Organization",
    location: "Chennai",
    rating: 4.7,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    specialties: ["Schizophrenia Research", "Community Mental Health"],
    verified: true,
    available: true,
    address: "Anna Nagar, Chennai, Tamil Nadu",
    phone: "+91 44 2615 3971",
    website: "https://scarfindia.org"
  },
  {
    id: 8,
    name: "Hope Trust",
    type: "Rehabilitation Centre",
    location: "Hyderabad",
    rating: 4.8,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    specialties: ["Alcohol De-addiction", "Drug Rehabilitation"],
    verified: true,
    available: true,
    address: "Banjara Hills, Hyderabad, Telangana",
    phone: "+91 40 1234 5678",
    website: "https://hopetrustindia.com"
  }
];

const ProviderList = ({ searchTerm, location, specialty }) => {
  const [providers, setProviders] = useState(MOCK_PROVIDERS);
  const [filteredProviders, setFilteredProviders] = useState(MOCK_PROVIDERS);

  useEffect(() => {
    let result = providers;

    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(lowerTerm) ||
        p.specialties.some(s => s.toLowerCase().includes(lowerTerm)) ||
        p.type.toLowerCase().includes(lowerTerm)
      );
    }

    if (location) {
      result = result.filter(p => p.location.includes(location));
    }

    if (specialty) {
      result = result.filter(p =>
        p.specialties.some(s => s === specialty) ||
        p.type === specialty
      );
    }

    setFilteredProviders(result);
  }, [searchTerm, location, specialty, providers]);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredProviders.map((provider) => (
        <motion.div
          key={provider.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -5 }}
          className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 group"
        >
          {/* Image & Badge */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={provider.image}
              alt={provider.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800 flex items-center gap-1 shadow-sm">
              <Star className="text-yellow-400 fill-yellow-400" size={14} />
              {provider.rating} ({provider.reviews})
            </div>
            {provider.verified && (
              <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-sm">
                <BadgeCheck size={14} /> Verified
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                {provider.name}
              </h3>
              <p className="text-blue-600 font-medium text-sm flex items-center gap-1">
                {provider.type}
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3 text-gray-600 text-sm">
                <MapPin size={18} className="text-gray-400 shrink-0 mt-0.5" />
                <span>{provider.address}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 text-sm">
                <div className="flex flex-wrap gap-2">
                  {provider.specialties.slice(0, 3).map((s, i) => (
                    <span key={i} className="bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-xs font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2">
                <Calendar size={16} />
                Book Appt
              </button>
              <button className="px-4 py-2.5 border border-gray-200 hover:border-blue-200 hover:bg-blue-50 rounded-xl text-gray-600 transition-colors">
                <Phone size={18} />
              </button>
              <button className="px-4 py-2.5 border border-gray-200 hover:border-blue-200 hover:bg-blue-50 rounded-xl text-gray-600 transition-colors">
                <Globe size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      ))}

      {filteredProviders.length === 0 && (
        <div className="col-span-full text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
            <Search size={32} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">No providers found</h3>
          <p className="text-gray-500">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};

export default ProviderList;
