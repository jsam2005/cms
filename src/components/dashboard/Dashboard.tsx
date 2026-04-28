import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { AdminDashboard } from './AdminDashboard';
import { FacultyDashboard } from './faculty/FacultyDashboard';
import { StudentDashboard } from './StudentDashboard';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  console.log('Dashboard: Current user:', user);
  console.log('Dashboard: User role:', user?.role);

  // Render different dashboard based on user role
  switch (user?.role) {
    case 'admin':
      console.log('Dashboard: Rendering AdminDashboard');
      return <AdminDashboard />;
    case 'faculty':
      console.log('Dashboard: Rendering FacultyDashboard');
      return <FacultyDashboard />;
    case 'student':
      console.log('Dashboard: Rendering StudentDashboard');
      return <StudentDashboard />;
    default:
      console.log('Dashboard: No role found, defaulting to AdminDashboard');
      return <AdminDashboard />; // Default fallback
  }
};
