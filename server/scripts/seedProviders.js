const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Provider = require('../models/Provider');
const providers = require('../data/premiumProviders.json');

dotenv.config();

const seedProviders = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mental-health-db');
        console.log('MongoDB Connected');

        // Clear existing providers (optional: comment out if you want to append)
        // await Provider.deleteMany({});
        // console.log('Existing providers cleared');

        // Check if providers already exist to avoid duplicates
        for (const providerData of providers) {
            const exists = await Provider.findOne({ name: providerData.name });
            if (!exists) {
                await Provider.create(providerData);
                console.log(`Added: ${providerData.name}`);
            } else {
                console.log(`Skipped (already exists): ${providerData.name}`);
            }
        }

        console.log('Provider seeding complete');
        process.exit();
    } catch (err) {
        console.error('Error seeding providers:', err);
        process.exit(1);
    }
};

seedProviders();
