import { Request } from 'express';
import { User, UserRole } from '@prisma/client';

export interface AuthenticatedRequest extends Request {
  user?: User;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: UserRole;
}

export interface CreateCourseData {
  title: string;
  description?: string;
  code: string;
  credits?: number;
  startDate: Date;
  endDate: Date;
}

export interface CreateModuleData {
  title: string;
  description?: string;
  orderIndex: number;
  courseId: string;
}

export interface CreateLessonData {
  title: string;
  content?: string;
  videoUrl?: string;
  orderIndex: number;
  duration?: number;
  moduleId: string;
}

export interface CreateAssignmentData {
  title: string;
  description: string;
  type: string;
  maxPoints?: number;
  dueDate: Date;
  courseId: string;
}

export interface SubmissionData {
  content?: string;
  assignmentId: string;
}

export interface GradeData {
  points: number;
  maxPoints: number;
  feedback?: string;
  submissionId: string;
}

export interface AnnouncementData {
  title: string;
  content: string;
  isPinned?: boolean;
  courseId: string;
}

export interface DiscussionData {
  title: string;
  description?: string;
  courseId: string;
}

export interface DiscussionPostData {
  content: string;
  discussionId: string;
  parentId?: string;
}