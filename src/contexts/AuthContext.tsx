import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginCredentials, RegisterData } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

// Mock user data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@college.com',
    role: 'admin',
    department: 'Administration',
  },
  {
    id: '2',
    name: 'Faculty User',
    email: 'faculty@college.com',
    role: 'faculty',
    department: 'Computer Science',
  },
  {
    id: '3',
    name: 'Student User',
    email: 'student@college.com',
    role: 'student',
    department: 'Computer Science',
  },
];

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true);
    
    console.log('AuthContext: Login attempt with credentials:', credentials);
    console.log('AuthContext: Available mock users:', mockUsers);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock authentication logic - accept any email with password 'admin'
    const foundUser = mockUsers.find(u => u.email === credentials.email);
    
    console.log('AuthContext: Found user:', foundUser);
    console.log('AuthContext: Password check:', credentials.password === 'admin');
    
    // For demo purposes, accept any email with password 'admin'
    if (credentials.password === 'admin') {
      let userToLogin: User;
      
      if (foundUser) {
        // Use the found user with their correct role
        userToLogin = foundUser;
      } else {
        // Create a default user based on email domain
        let role: 'student' | 'faculty' | 'admin' = 'admin';
        
        if (credentials.email.includes('student@college.com')) {
          role = 'student';
        } else if (credentials.email.includes('faculty@college.com')) {
          role = 'faculty';
        } else if (credentials.email.includes('admin@college.com')) {
          role = 'admin';
        }
        
        userToLogin = {
          id: 'demo',
          name: `Demo ${role.charAt(0).toUpperCase() + role.slice(1)} User`,
          email: credentials.email,
          role: role,
          department: `${role.charAt(0).toUpperCase() + role.slice(1)} Department`,
        };
      }
      
      setUser(userToLogin);
      localStorage.setItem('user', JSON.stringify(userToLogin));
      setIsLoading(false);
      console.log('AuthContext: Login successful with user:', userToLogin);
      return true;
    }
    
    setIsLoading(false);
    console.log('AuthContext: Login failed - wrong password');
    return false;
  };

  const register = async (data: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock registration logic
    const newUser: User = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      role: data.role,
      department: data.department,
    };
    
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
