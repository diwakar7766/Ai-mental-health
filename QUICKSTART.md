# Quick Start Guide - MindfulAI

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js 16+ installed
- MongoDB running locally or MongoDB Atlas account
- Git (optional)

## Step 1: Clone or Download Project
```bash
# If using git
git clone <repository-url>
cd ideathon

# Or extract the zip file to your desired location
```

## Step 2: Install Dependencies

### Install All Dependencies
```bash
npm run install:all
```

### Or Install Separately
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install && cd ..

# Install server dependencies
cd server && npm install && cd ..
```

## Step 3: Configure Environment

### Server Configuration
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mental-health-db
JWT_SECRET=your-secret-key-here-change-in-production
CLIENT_URL=http://localhost:5173
```

### Client Configuration (Optional)
```bash
cd client
# Create .env.local if needed
echo "VITE_API_URL=http://localhost:5000" > .env.local
echo "VITE_SOCKET_URL=http://localhost:5000" >> .env.local
```

## Step 4: Start MongoDB

### Option A: Local MongoDB
```bash
# On Windows (if MongoDB is installed)
mongod

# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

### Option B: MongoDB Atlas (Cloud)
Update MONGO_URI in `.env` with your MongoDB Atlas connection string

## Step 5: Start the Application

### Option A: Development Mode (Recommended)
```bash
npm run dev
```

This will automatically start both:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Option B: Start Separately
```bash
# Terminal 1 - Backend
cd server
node server.js

# Terminal 2 - Frontend
cd client
npm run dev
```

## Step 6: Access the Application

Open your browser and navigate to:
- **Frontend:** http://localhost:5173
- **API:** http://localhost:5000

## 📝 Test Credentials

Create a test account by clicking "Get Started" and registering with:
- Name: Test User
- Email: test@example.com
- Password: TestPassword123!

## 🧪 Testing Features

### Free Features
1. Login/Register
2. Dashboard access
3. AI Chat (available in Dashboard)
4. Mood tracking
5. Settings & Profile

### Premium Features (Demo Mode)
1. Navigate to Pricing page
2. Click "Upgrade to Premium"
3. Premium features are enabled (video/voice calls, analytics, etc.)

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
# macOS/Linux
lsof -i :5000

# Kill the process
kill -9 <PID>

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### MongoDB Connection Error
- Verify MongoDB is running: `mongo` or `mongosh`
- Check MONGO_URI in `.env`
- Ensure database exists

### CORS Error
- Verify CLIENT_URL is set correctly in server `.env`
- Make sure frontend and backend are on correct ports

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules client/node_modules server/node_modules
npm run install:all
```

## 📦 Build for Production

### Build Frontend
```bash
cd client
npm run build
```

### Start Production Server
```bash
cd server
NODE_ENV=production node server.js
```

## 📚 Project Structure

```
ideathon/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand state management
│   │   ├── config/        # Configuration
│   │   └── App.jsx        # Main app
│   ├── package.json
│   └── vite.config.js
│
├── server/                # Node.js Backend
│   ├── controllers/       # Route controllers
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── server.js         # Main server file
│   └── package.json
│
├── package.json          # Root package
└── README.md            # Documentation
```

## 🎯 Key Features to Try

### 1. Authentication
- Register a new account
- Login with credentials
- Check profile settings
- Change password

### 2. User Interface
- Explore the landing page
- Check pricing page
- View responsive design on mobile

### 3. Dashboard
- Access after login
- View mood tracker
- Use AI chat interface
- Check your profile

### 4. Settings
- Update profile information
- Change password
- Manage notifications
- View subscription status

### 5. Premium Features
- View pricing plans
- Simulate premium upgrade
- See video call features
- Check advanced analytics

## 🚨 Important Notes

1. **Data Persistence**: Data is stored in MongoDB locally
2. **Email Features**: Disabled in development (configure SMTP in .env to enable)
3. **Payment Processing**: Stripe integration not active in demo
4. **Video Calls**: Infrastructure ready, requires STUN servers configuration
5. **Authentication**: JWT tokens expire after 7 days

## 📞 Support & Help

If you encounter issues:
1. Check the troubleshooting section above
2. Review error messages in browser console (F12)
3. Check server logs in terminal
4. Verify all environment variables are set correctly

## 🌟 Next Steps

1. **Customize**: Modify colors, fonts, and content to match your brand
2. **Add Features**: Integrate payment processing, email service
3. **Deploy**: Push to production using Vercel, Railway, or DigitalOcean
4. **Scale**: Add caching, optimization, and monitoring

## ✅ Checklist for Production

- [ ] Update JWT_SECRET to random value
- [ ] Configure production MongoDB
- [ ] Set up email service
- [ ] Configure Stripe
- [ ] Enable HTTPS
- [ ] Set up logging
- [ ] Configure rate limiting
- [ ] Setup automated backups
- [ ] Test all features
- [ ] Setup monitoring

Happy coding! 🚀
