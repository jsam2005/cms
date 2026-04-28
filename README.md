# College Management System

A modern, professional College Management Web Application built with React, TypeScript, and Material-UI. This application provides a comprehensive dashboard for managing students, faculty, events, finance, and other administrative tasks.

## 🚀 Features

### Dashboard
- **Modern UI Design**: Clean, responsive layout with professional color scheme
- **Statistics Cards**: Real-time overview of students, teachers, events, and food services
- **Interactive Charts**: Finance tracking with income/expense visualization
- **Calendar Widget**: School performance tracking with interactive calendar
- **Role-based Access**: Different views for Admin, Faculty, and Students

### Navigation
- **Sidebar Menu**: Fixed sidebar with organized navigation items
- **Top Bar**: Search functionality, notifications, and user profile
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Authentication
- **Secure Login**: Role-based authentication system
- **Demo Accounts**: Pre-configured accounts for testing
- **Session Management**: Persistent login state

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **UI Library**: Material-UI (MUI) v5
- **Charts**: Recharts for data visualization
- **Routing**: React Router DOM v6
- **State Management**: React Context API
- **Styling**: Emotion (CSS-in-JS)
- **Icons**: Material Icons
- **Fonts**: Inter (Google Fonts)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd college-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔐 Demo Accounts

The application comes with pre-configured demo accounts for testing:

| Role | Email | Password |
|------|-------|----------|
| Admin | john@example.com | password |
| Faculty | sarah@example.com | password |
| Student | mike@example.com | password |

## 📱 Features Overview

### Dashboard Components
- **Statistics Overview**: Key metrics displayed in cards
- **Finance Chart**: Area chart showing income vs expenses
- **Calendar Widget**: Interactive calendar for date selection
- **Progress Indicators**: Visual progress bars for events and food services

### Navigation Structure
- Dashboard
- Students Management
- Teacher Management
- Events
- Finance
- Food Services
- Apps & Utilities
- Charts & Analytics
- Forms & Tables

### Design System
- **Color Palette**: Professional blue-based theme (#195BFF primary)
- **Typography**: Inter font family for modern readability
- **Spacing**: Consistent 8px grid system
- **Shadows**: Subtle elevation with custom shadow system
- **Border Radius**: 12px for cards, 8px for buttons

## 🎨 Design Specifications

The application follows the provided design specification:

- **Layout**: Fixed sidebar (250px) with top navigation bar (68px height)
- **Background**: Light gray (#F7F8FB) with white cards
- **Typography**: Inter font with proper hierarchy
- **Components**: Material-UI components with custom styling
- **Responsive**: Mobile-first approach with breakpoint system

## 📊 Dashboard Statistics

The dashboard displays real-time statistics:
- **Total Students**: 9,825 (+0.5% growth)
- **Total Teachers**: 653 (-2% change)
- **Events**: 887 (62% progress)
- **Food Services**: 175 (38% progress)

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── LoginForm.tsx
│   ├── common/
│   │   └── Layout.tsx
│   └── dashboard/
│       └── Dashboard.tsx
├── contexts/
│   └── AuthContext.tsx
├── theme/
│   └── index.ts
├── types/
│   └── index.ts
├── App.tsx
└── index.tsx
```

## 🚀 Deployment

The application is ready for deployment to any static hosting service:

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder** to your preferred hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ using React, TypeScript, and Material-UI**
