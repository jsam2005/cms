export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'faculty' | 'admin';
  avatar?: string;
  department?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  studentId: string;
  department: string;
  major: string;
  year: number;
  gpa: number;
  status: 'active' | 'inactive' | 'graduated';
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  facultyId: string;
  department: string;
  position: string;
  specialization: string;
  status: 'active' | 'inactive';
}

export interface Course {
  id: string;
  code: string;
  name: string;
  description: string;
  credits: number;
  department: string;
  instructorId: string;
  instructorName: string;
  semester: string;
  year: number;
  capacity: number;
  enrolled: number;
  schedule: CourseSchedule[];
  prerequisites: string[];
  status: 'active' | 'inactive' | 'completed';
}

export interface CourseSchedule {
  day: string;
  startTime: string;
  endTime: string;
  room: string;
  building: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  semester: string;
  year: number;
  grade?: string;
  status: 'enrolled' | 'dropped' | 'completed';
  enrollmentDate: Date;
}

export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  date: Date;
  status: 'present' | 'absent' | 'late' | 'excused';
  instructorId: string;
  notes?: string;
}

export interface Grade {
  id: string;
  studentId: string;
  courseId: string;
  assignmentType: 'quiz' | 'exam' | 'project' | 'participation';
  score: number;
  maxScore: number;
  percentage: number;
  semester: string;
  year: number;
  submittedBy: string;
  submittedAt: Date;
}

export interface Fee {
  id: string;
  studentId: string;
  type: 'tuition' | 'library' | 'laboratory' | 'other';
  amount: number;
  dueDate: Date;
  status: 'pending' | 'paid' | 'overdue';
  paidAmount?: number;
  paidDate?: Date;
  description: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  targetAudience: 'all' | 'students' | 'faculty' | 'admin';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  expiresAt?: Date;
  isActive: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  subject: string;
  content: string;
  isRead: boolean;
  sentAt: Date;
  readAt?: Date;
}

export interface Document {
  id: string;
  name: string;
  type: 'transcript' | 'certificate' | 'id_card' | 'other';
  studentId?: string;
  facultyId?: string;
  uploadedBy: string;
  uploadedAt: Date;
  fileSize: number;
  fileUrl: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface Report {
  id: string;
  title: string;
  type: 'academic' | 'financial' | 'attendance' | 'enrollment';
  generatedBy: string;
  generatedAt: Date;
  parameters: Record<string, any>;
  fileUrl?: string;
  status: 'generating' | 'completed' | 'failed';
}

export interface DashboardStats {
  totalStudents: number;
  totalFaculty: number;
  totalCourses: number;
  totalEvents: number;
  studentGrowth: number;
  facultyGrowth: number;
  eventProgress: number;
  foodProgress: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: 'student' | 'faculty';
  department?: string;
  phone?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
