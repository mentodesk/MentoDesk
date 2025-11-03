/**
 * MENTODESK CENTRALIZED TYPE DEFINITIONS
 * =======================================
 * 
 * This file contains all type definitions for the Mentodesk platform
 * aligned with the comprehensive workflow requirements.
 * 
 * KEY CONCEPTS:
 * - Programs: Structured mentorship activities with multiple mentors/mentees
 * - 1-to-1: Direct mentor-mentee pairing for personalized mentorship
 * - Performance: Cascading from Mentee → Mentor → College → Super Admin
 */

// ============================================================================
// USER ROLES & AUTHENTICATION
// ============================================================================

export type UserRole = 'superadmin' | 'admin' | 'mentor' | 'mentee';

export interface BaseUser {
  id: string;
  organizationId: string;
  name: string;
  username: string;
  email: string;
  phone: string;
  role: UserRole;
  status: 'active' | 'inactive';
  createdAt: Date;
}

export interface SuperAdmin extends BaseUser {
  role: 'superadmin';
}

export interface CollegeAdmin extends BaseUser {
  role: 'admin';
  collegeId: string;
  collegeName: string;
}

export interface Mentor extends BaseUser {
  role: 'mentor';
  collegeId: string;
  collegeName: string;
  department: string;
  batchId?: string;
  experience: number; // years
}

export interface Mentee extends BaseUser {
  role: 'mentee';
  collegeId: string;
  collegeName: string;
  department: string;
  batchId?: string;
  experience?: number; // years
}

// ============================================================================
// COLLEGE MANAGEMENT
// ============================================================================

export interface College {
  id: string;
  logo?: string;
  name: string;
  code: string;
  adminCount: number;
  mentorCount: number;
  menteeCount: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  admins: CollegeAdmin[];
}

// ============================================================================
// BATCH MANAGEMENT
// ============================================================================

export type BatchType = 'mentor' | 'mentee';

export interface Batch {
  id: string;
  name: string;
  type: BatchType;
  description: string;
  collegeId: string;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'completed' | 'upcoming';
  memberCount: number;
}

// ============================================================================
// PROGRAMS & 1-TO-1 MENTORSHIP
// ============================================================================

export type MentorshipType = 'program' | 'one-to-one';

export interface Program {
  id: string;
  name: string;
  description: string;
  collegeId: string;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'completed' | 'upcoming';
  mentorIds: string[];
  menteeIds: string[];
  progress: number; // 0-100%
  createdBy: string; // admin id
  createdAt: Date;
}

export interface OneToOnePairing {
  id: string;
  collegeId: string;
  mentorId: string;
  menteeId: string;
  startDate: Date;
  endDate?: Date;
  status: 'active' | 'completed';
  createdBy: string; // admin id
  createdAt: Date;
}

// ============================================================================
// TASK MANAGEMENT
// ============================================================================

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'completed' | 'blocked';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  
  // Assignment context
  mentorshipType: MentorshipType;
  programId?: string; // if type is 'program'
  pairingId?: string; // if type is 'one-to-one'
  
  // Assignment
  assignedTo: string[]; // mentee ids (can be multiple for programs)
  assignedBy: string; // mentor or admin id
  mentorId?: string;
  
  // Dates
  createdAt: Date;
  dueDate?: Date;
  completedAt?: Date;
  
  // Attachments & collaboration
  attachments?: string[];
  comments?: TaskComment[];
}

export interface TaskComment {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  content: string;
  createdAt: Date;
}

// ============================================================================
// PERFORMANCE TRACKING
// ============================================================================

export interface PerformanceMetrics {
  totalTasks: number;
  completedTasks: number;
  todoTasks: number;
  inProgressTasks: number;
  reviewTasks: number;
  blockedTasks: number;
  completionRate: number; // percentage 0-100
}

export interface MenteePerformance {
  menteeId: string;
  programPerformance: PerformanceMetrics;
  oneToOnePerformance: PerformanceMetrics;
  overallPerformance: number; // cascaded from tasks
}

export interface MentorPerformance {
  mentorId: string;
  assignedMenteeCount: number;
  programPerformance: PerformanceMetrics;
  oneToOnePerformance: PerformanceMetrics;
  overallPerformance: number; // average of mentees
}

export interface CollegePerformance {
  collegeId: string;
  totalMentors: number;
  totalMentees: number;
  programPerformance: PerformanceMetrics;
  oneToOnePerformance: PerformanceMetrics;
  overallPerformance: number; // average of mentors
}

export interface GlobalPerformance {
  totalColleges: number;
  totalMentors: number;
  totalMentees: number;
  overallPerformance: number; // average of colleges
  colleges: CollegePerformance[];
}

// ============================================================================
// PERFORMANCE CATEGORIES
// ============================================================================

export type PerformanceCategory = 'excellent' | 'good' | 'needs-attention';

export function getPerformanceCategory(percentage: number): PerformanceCategory {
  if (percentage >= 80) return 'excellent';
  if (percentage >= 70) return 'good';
  return 'needs-attention';
}

// ============================================================================
// DASHBOARD DATA TYPES
// ============================================================================

export interface DashboardKPI {
  label: string;
  value: number;
  trend?: number; // percentage change
  icon?: string;
}

export interface TrendDataPoint {
  date: string;
  completed: number;
  assigned: number;
}

export type TrendPeriod = 'week' | 'month';

// ============================================================================
// REPORTING TYPES
// ============================================================================

export interface CollegeReport {
  collegeId: string;
  collegeName: string;
  adminCount: number;
  mentorCount: number;
  menteeCount: number;
  totalTasks: number;
  completedTasks: number;
  assignedTasks: number;
  performance: number;
  category: PerformanceCategory;
}

export interface MentorReport {
  mentorId: string;
  mentorName: string;
  department: string;
  assignedMentees: number;
  programTasks: number;
  oneToOneTasks: number;
  totalTasks: number;
  completedTasks: number;
  performance: number;
}

export interface MenteeReport {
  menteeId: string;
  menteeName: string;
  department: string;
  batch: string;
  programTasks: number;
  oneToOneTasks: number;
  totalTasks: number;
  completedTasks: number;
  performance: number;
}

// ============================================================================
// BULK UPLOAD TYPES
// ============================================================================

export interface MentorUploadData {
  organizationId: string;
  name: string;
  username: string;
  password: string;
  email: string;
  phone: string;
  department: string;
  experience: number;
  batchId?: string;
}

export interface MenteeUploadData {
  organizationId: string;
  name: string;
  username: string;
  password: string;
  email: string;
  phone: string;
  department: string;
  batchId?: string;
  experience?: number;
}
