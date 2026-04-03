# NeuroVox - Professional Mental Wellness Platform

A sophisticated, full-stack mental health application with AI support, professional therapist connections, video/voice calling, and advanced analytics.

## 🚀 Features Overview

### Core Features (Free Plan)
- ✅ **24/7 AI Chat Support** - Instant conversational AI support anytime
- ✅ **Mood Tracking** - Visual emotional pattern tracking
- ✅ **Community Access** - Connect with other users
- ✅ **Basic Analytics** - Understand your trends
- ✅ **Email Support** - Get help when you need it

### Premium Features
- 🎥 **Professional Video Calls** - Connect with licensed therapists
- 🎙️ **Voice Calling** - High-quality therapy sessions
- 📅 **Appointment Scheduling** - Book therapy sessions in advance
- 📊 **Advanced Analytics** - Deep emotional insights
- 🔐 **Session Recording** - Review your sessions anytime
- 📝 **Session Notes** - Professional session documentation
- ⚡ **Priority Support** - 24/7 priority email & chat support
- 💾 **Data Export** - Export your mental health records

## 🔐 Security & Authentication

### Enhanced Authentication Features
- **Password Validation** - Strong password requirements (min 8 chars, uppercase, lowercase, numbers, special chars)
- **Account Lockout** - Automatic lock after 5 failed login attempts
- **Email Verification** - Verify user email addresses
- **Password Reset** - Secure password recovery via email
- **Session Management** - Track login history
- **Two-Factor Authentication Ready** - Infrastructure for 2FA
- **JWT Tokens** - Secure token-based authentication

## 📱 User Interface

### Professional Design
- **Modern Gradients** - Beautiful blue-to-teal color schemes
- **Responsive Layout** - Perfect on mobile, tablet, and desktop
- **Smooth Animations** - Framer Motion for delightful interactions
- **Accessibility** - WCAG compliant components
- **Dark Mode Ready** - Infrastructure for dark theme

### Key Pages
- **Landing Page** - Marketing homepage with testimonials & features
- **Pricing Page** - Transparent pricing with feature comparison
- **Dashboard** - Personalized user dashboard
- **Settings** - Profile, security, subscription, and notification settings
- **Video Call Interface** - Professional call UI with quality metrics
- **Login/Register** - Beautiful authentication flows

## 🛠️ Tech Stack

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express-validator** - Input validation
- **Nodemailer** - Email sending
- **Multer** - File uploads

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Socket.io Client** - Real-time communication
- **Simple Peer** - WebRTC for video calls

## 📊 Database Models

### User Model
```javascript
{
  name, email, password,
  profilePicture, phone, bio,
  subscriptionTier, premiumExpiry,
  isEmailVerified, emailVerificationToken,
  passwordResetToken, passwordResetTokenExpiry,
  lastLogin, loginAttempts, isAccountLocked,
  twoFactorEnabled, twoFactorSecret
}
```

### Subscription Model
```javascript
{
  userId, plan, stripeSubscriptionId,
  status, startDate, endDate, renewalDate,
  voiceCallEnabled, videoCallEnabled,
  therapistAccessEnabled, prioritySupportEnabled,
  analyticsEnabled, billingHistory
}
```

### VideoSession Model
```javascript
{
  sessionId, type (voice/video),
  initiatorId, recipientId,
  status, startTime, endTime, duration,
  qualityScore, totalPacketsLost, averageLatency,
  meetingLink, isRecorded, recordingUrl, notes
}
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `GET /api/auth/user` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/verify-email` - Verify email
- `POST /api/auth/logout` - Logout

### Video Calls
- `GET /api/video-call/access` - Check call access
- `POST /api/video-call/initiate` - Start call
- `POST /api/video-call/answer` - Answer call
- `POST /api/video-call/decline` - Decline call
- `POST /api/video-call/end` - End call
- `GET /api/video-call/history` - Get call history
- `GET /api/video-call/active` - Get active call
- `POST /api/video-call/metrics` - Update quality metrics

### Subscriptions
- `GET /api/subscription/` - Get subscription details
- `POST /api/subscription/upgrade` - Upgrade to premium
- `POST /api/subscription/cancel` - Cancel subscription
- `GET /api/subscription/plans` - Get pricing plans
- `GET /api/subscription/is-premium` - Check premium status
- `GET /api/subscription/billing-history` - Get billing history

## ⚙️ Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- MongoDB local or cloud instance
- Git

### Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your configuration
node server.js
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

### Environment Variables

**Server (.env)**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mental-health-db
JWT_SECRET=your-super-secret-key
CLIENT_URL=http://localhost:5173
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

**Client (.env.local)**
```
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

## 🚀 Deployment

### Production Checklist
- [ ] Update JWT_SECRET to strong random value
- [ ] Configure MongoDB Atlas
- [ ] Set up Stripe integration
- [ ] Configure email service (SendGrid/Gmail)
- [ ] Set up AWS S3 for recordings
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Set up monitoring & logging
- [ ] Enable rate limiting
- [ ] Set up automated backups

### Deployment Platforms
Recommended: Vercel (Frontend), Railway/Heroku/DigitalOcean (Backend)

## 📈 Future Enhancements

- [ ] Integration with Stripe for payments
- [ ] Two-factor authentication
- [ ] Social login (Google, GitHub, Apple)
- [ ] Appointment notifications
- [ ] Insurance integration
- [ ] Prescription management
- [ ] Group therapy sessions
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard for therapists
- [ ] AI-powered recommendation engine
- [ ] Emergency crisis support hotline
- [ ] Family/support network features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Support

For support, email support@neurovox.com or open an issue on GitHub.

## 👥 Team

Developed with ❤️ by the NeuroVox Team

---

**Last Updated:** February 2026
**Version:** 1.0.0
# Ai-mental-health
