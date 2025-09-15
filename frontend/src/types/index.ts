export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  id: string;
  title: string;
  description?: string;
  code: string;
  credits: number;
  isActive: boolean;
  startDate: string;
  endDate: string;
  instructorId: string;
  instructor: User;
  createdAt: string;
  updatedAt: string;
  _count?: {
    enrollments: number;
    modules: number;
    assignments: number;
  };
}

export interface Enrollment {
  id: string;
  enrolledAt: string;
  completedAt?: string;
  progress: number;
  userId: string;
  courseId: string;
  user: User;
  course: Course;
}

export interface Module {
  id: string;
  title: string;
  description?: string;
  orderIndex: number;
  isPublished: boolean;
  courseId: string;
  course: Course;
  lessons: Lesson[];
  createdAt: string;
  updatedAt: string;
}

export interface Lesson {
  id: string;
  title: string;
  content?: string;
  videoUrl?: string;
  orderIndex: number;
  duration?: number;
  isPublished: boolean;
  moduleId: string;
  module: Module;
  files: File[];
  createdAt: string;
  updatedAt: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  type: 'QUIZ' | 'PROJECT' | 'ESSAY' | 'PRACTICAL';
  maxPoints: number;
  dueDate: string;
  isPublished: boolean;
  courseId: string;
  course: Course;
  submissions: Submission[];
  files: File[];
  createdAt: string;
  updatedAt: string;
}

export interface Submission {
  id: string;
  content?: string;
  status: 'PENDING' | 'SUBMITTED' | 'GRADED' | 'LATE';
  submittedAt: string;
  assignmentId: string;
  userId: string;
  assignment: Assignment;
  user: User;
  files: File[];
  grade?: Grade;
  updatedAt: string;
}

export interface Grade {
  id: string;
  points: number;
  maxPoints: number;
  feedback?: string;
  gradedAt: string;
  submissionId: string;
  graderId: string;
  submission: Submission;
  grader: User;
  updatedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  courseId: string;
  authorId: string;
  course: Course;
  author: User;
  createdAt: string;
  updatedAt: string;
}

export interface Discussion {
  id: string;
  title: string;
  description?: string;
  isLocked: boolean;
  courseId: string;
  course: Course;
  posts: DiscussionPost[];
  createdAt: string;
  updatedAt: string;
}

export interface DiscussionPost {
  id: string;
  content: string;
  discussionId: string;
  authorId: string;
  parentId?: string;
  discussion: Discussion;
  author: User;
  parent?: DiscussionPost;
  replies: DiscussionPost[];
  createdAt: string;
  updatedAt: string;
}

export interface File {
  id: string;
  originalName: string;
  filename: string;
  mimetype: string;
  size: number;
  path: string;
  uploadedAt: string;
  lessonId?: string;
  assignmentId?: string;
  submissionId?: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  role?: 'STUDENT' | 'INSTRUCTOR';
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}