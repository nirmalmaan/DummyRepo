# BrightXR - Immersive AR/VR Learning Platform

BrightXR is a comprehensive educational platform that combines cutting-edge AR/VR technology with AI-powered insights to create engaging and effective learning experiences for students, teachers, and parents.

## 🌟 Features

### For Students
- **AR/VR Learning**: Immersive 3D learning experiences
- **Brighta AI**: Personalized learning paths and insights
- **Educational Games**: Fun, interactive learning through games
- **Progress Tracking**: Comprehensive dashboard and analytics
- **Practice Tests**: Access to practice papers and quizzes

### For Teachers
- **Quiz Builder**: Create engaging assessments
- **Student Management**: Track class progress and performance
- **AI Insights**: Get AI-powered student performance insights
- **Progress Reports**: Generate detailed analytics and reports

### For Parents
- **Screen Time Control**: Monitor and control device usage
- **Progress Monitoring**: Track your child's learning journey
- **Detailed Reports**: Access comprehensive progress reports
- **Teacher Communication**: Stay connected with educators

## 🚀 Technology Stack

- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage, Hosting)
- **AI Engine**: Flask API for student insights
- **Games**: Unity WebGL integration + Educational APIs
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React for beautiful icons

## 📁 Project Structure

```
brightxr/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── auth/              # Authentication pages
│   │   ├── features/          # Features showcase
│   │   ├── tests-papers/      # Tests and practice papers
│   │   ├── games/             # Games hub
│   │   ├── about/             # About us page
│   │   ├── contact/           # Contact page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # Reusable components
│   │   ├── auth/              # Authentication components
│   │   └── layout/            # Layout components
│   ├── contexts/              # React contexts
│   │   └── AuthContext.tsx    # Authentication context
│   ├── lib/                   # Utility libraries
│   │   └── firebase.ts        # Firebase configuration
│   └── types/                 # TypeScript type definitions
├── public/                    # Static assets
├── .env.example              # Environment variables template
└── package.json              # Dependencies and scripts
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Firebase project

### 1. Clone and Install
```bash
git clone <repository-url>
cd brightxr
npm install
```

### 2. Firebase Setup
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication, Firestore, and Storage
3. Copy your Firebase config from Project Settings
4. Create `.env.local` file based on `.env.example`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🔐 Authentication

The platform supports three user roles:
- **Students**: Access learning content, games, and track progress
- **Teachers**: Manage classes, create quizzes, and view insights
- **Parents**: Monitor children's progress and control screen time

## 🎮 Games Integration

BrightXR includes:
- **Unity WebGL Games**: Educational games built with Unity
- **API Integration**: Connect to external educational game APIs
- **Progress Tracking**: Monitor game performance and learning outcomes

## 📊 AI Features

- **Brighta AI**: Personalized learning recommendations
- **Weak Point Analysis**: Identify areas for improvement
- **Performance Insights**: AI-powered analytics and suggestions

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
npm run build
firebase deploy
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Email**: info@brightxr.com
- **Phone**: +91 98765 43210
- **Website**: [brightxr.com](https://brightxr.com)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Firebase for backend services
- Tailwind CSS for styling
- Lucide for beautiful icons
- All contributors and supporters

---

**BrightXR** - Transforming Education Through Technology 🚀
