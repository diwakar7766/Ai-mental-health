import React from 'react';

const PremiumCareConnectCard = ({ onConnect, onUpgrade, isPremium }) => {
  const handleClick = () => {
    if (isPremium) {
      onConnect();
    } else {
      onUpgrade();
    }
  };

  return (
    <div className="border rounded-lg p-5 shadow-sm">
      <h3 className="text-lg font-semibold">
        Premium Care Connect
        <span className="ml-2 text-xs bg-yellow-400 text-black px-2 py-1 rounded">
          PREMIUM
        </span>
      </h3>

      <p className="text-sm text-gray-600 mt-2">
        Connect with verified mental health hospitals and psychologists across India.
      </p>

      <button
        onClick={handleClick}
        className={`mt-4 px-4 py-2 rounded text-white ${
          isPremium ? 'bg-purple-600' : 'bg-gray-400'
        }`}
      >
        {isPremium ? 'Connect Now' : 'Upgrade to Premium'}
      </button>
    </div>
  );
};

export default PremiumCareConnectCard;
