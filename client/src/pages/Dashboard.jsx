import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import MoodTracker from '../components/MoodTracker';
import ChatInterface from '../components/ChatInterface';
import ProviderList from '../components/ProviderList';
import useAuthStore from '../store/authStore';
import { Video, Shield } from 'lucide-react';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('chat');
    const { user } = useAuthStore();
    // For demo, show all India, all specialties. You can add filters as needed.
    const isPremium = user?.subscriptionTier === 'premium';

    return (
        <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        {activeTab === 'chat' && 'AI Support Chat'}
                        {activeTab === 'mood' && 'Mood Tracker'}
                        {activeTab === 'video' && 'Video Counseling'}
                        {activeTab === 'premium-care' && (
                            <span className="flex items-center gap-2">
                                <Shield className="inline-block text-yellow-500" size={28} />
                                Premium Care Connect
                            </span>
                        )}
                    </h1>
                    <p className="text-gray-500 mt-1">
                        {activeTab === 'chat' && 'Chat with our empathetic AI assistant.'}
                        {activeTab === 'mood' && 'Track your emotional well-being over time.'}
                        {activeTab === 'video' && 'Connect with professional counselors.'}
                        {activeTab === 'premium-care' && 'Browse and connect with trusted, verified mental health hospitals and psychologists across India. All providers are vetted for trust, transparency, and professional support.'}
                    </p>
                </header>

                {activeTab === 'chat' && <ChatInterface />}
                {activeTab === 'mood' && <MoodTracker />}
                {activeTab === 'video' && (
                    <div className="bg-white rounded-2xl p-12 text-center border dashed border-2 border-gray-200">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
                            <Video size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Video Sessions Coming Soon</h3>
                        <p className="text-gray-500 max-w-md mx-auto">
                            We are currently onboarding licensed therapists to provide you with the best care. Check back later!
                        </p>
                    </div>
                )}
                {activeTab === 'premium-care' && (
                    <div className="bg-white rounded-2xl p-6 border border-yellow-100 shadow-md">
                        <h2 className="text-xl font-semibold mb-4 text-yellow-700">Verified Hospitals & Psychologists</h2>
                        <ProviderList state={''} city={''} specialty={''} isPremium={isPremium} />
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default Dashboard;
