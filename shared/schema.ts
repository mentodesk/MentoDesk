import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

/**
 * MENTODESK PERFORMANCE CALCULATION SYSTEM
 * =========================================
 * 
 * CASCADING HIERARCHICAL PERFORMANCE MODEL
 * 
 * This system implements a fully cascading hierarchical performance calculation
 * where each level's performance flows upward through the organizational structure.
 * 
 * PERFORMANCE FORMULAS (Single Source of Truth):
 * 
 * LEVEL 1: Mentee Performance %
 *    Formula: (Completed Tasks / Total Tasks) × 100
 *    Range: 0-100%
 *    Description: Foundation level - individual task completion rate
 *    Example: 15 completed / 20 total = 75%
 * 
 * LEVEL 2: Mentor Performance %
 *    Formula: Average of All Assigned Mentees' Performance
 *    Range: 0-100%
 *    Description: Cascades from mentees - average of all mentee performances
 *    Example: (Mentee1: 75% + Mentee2: 85% + Mentee3: 90%) / 3 = 83.33%
 * 
 * LEVEL 3: College Admin Performance %
 *    Formula: Average of All Mentors' Performance in that College
 *    Range: 0-100%
 *    Description: Cascades from mentors - average of all mentor performances
 *    Example: (Mentor1: 83% + Mentor2: 78% + Mentor3: 92% + Mentor4: 88%) / 4 = 85.25%
 * 
 * LEVEL 4: Super Admin Global Performance %
 *    Formula: Average of All Colleges' Performance
 *    Range: 0-100%
 *    Description: Cascades from colleges - average of all college performances
 *    Example: (College1: 85% + College2: 76% + College3: 88% + College4: 68%) / 4 = 79.25%
 * 
 * CASCADING FLOW:
 * Mentee Tasks → Mentee % → Mentor % → College % → Super Admin %
 * 
 * SINGLE SOURCE LOGIC APPLICATION:
 * - Admin Dashboard: College performance (average of mentors)
 * - Super Admin Dashboard: Global performance (average of colleges)
 * - Admin Batches: Batch performance (average of mentors in batch)
 * - Super Admin Batches: User-based performance (follows hierarchy)
 * - Super Admin Programs: Program-based performance (follows hierarchy)
 * - Reports: Weekly/monthly reports (follows hierarchy)
 * 
 * DASHBOARD COMPONENTS:
 * - KPI Header: Displays key counts (Total Tasks, Completed, Blocked, Pending)
 * - Performance Chart: Bar or donut chart showing % completion
 * - Trend Graph: Daily/Weekly/Monthly completion rate over time
 * - Ranking Table: Top mentors and mentees by performance
 * - Task Table: Interactive list with filters (status, mentee, mentor, priority)
 * - Feedback Widget: Direct communication panel for mentor-mentee interaction
 * 
 * ROLE-BASED VIEWS:
 * - Super Admin Dashboard: System-wide oversight with college-level averaging
 * - College Admin Dashboard: College oversight with mentor-level averaging
 * - Mentor Dashboard: Mentee management with individual performance tracking
 * - Mentee Dashboard: Personal progress with task completion tracking
 * 
 * IMPLEMENTATION NOTES:
 * - All calculations handle division by zero (return 0 if no entities exist)
 * - Performance updates cascade upward when task status changes
 * - Trend data aggregated daily/weekly/monthly for historical analysis
 * - Rankings sorted by performance percentage (descending)
 * - College admins see only their own college data (no cross-college visibility)
 * - All task tables include mentor-based filters for admin roles
 * - Create Task button appears above all task boards
 * 
 * CURRENT IMPLEMENTATION STATUS:
 * ✅ All Dashboards: Fully implement cascading formulas with proper aggregation
 * ✅ AdminReports: Weekly/monthly analytics using cascading performance
 * ✅ TaskTable: Mentor-based filtering for admin roles
 * ⚠️  BatchManagement: Uses mock weighted composite - needs backend to implement cascading
 * ⚠️  ProgramsPage: Uses performanceScore from data - will be correct with backend
 * 
 * BACKEND INTEGRATION REQUIREMENTS:
 * When implementing backend, ensure:
 * - Mentee completionRate = (completed / total) × 100
 * - Mentor completionRate = average of assigned mentees' completionRate
 * - College completionRate = average of all mentors' completionRate
 * - Use completionRate as single source of truth (remove weighted composite fields)
 */

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Colleges table
export const colleges = pgTable("colleges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  logo: text("logo"),
  status: text("status").notNull().default('active'), // 'active' | 'inactive'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCollegeSchema = createInsertSchema(colleges).omit({ id: true, createdAt: true });
export type InsertCollege = z.infer<typeof insertCollegeSchema>;
export type College = typeof colleges.$inferSelect;

// College Admins table
export const collegeAdmins = pgTable("college_admins", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  organizationId: text("organization_id").notNull().unique(),
  name: text("name").notNull(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCollegeAdminSchema = createInsertSchema(collegeAdmins).omit({ id: true, createdAt: true });
export type InsertCollegeAdmin = z.infer<typeof insertCollegeAdminSchema>;
export type CollegeAdmin = typeof collegeAdmins.$inferSelect;

// Batches table
export const batches = pgTable("batches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  name: text("name").notNull(),
  year: integer("year").notNull(),
  status: text("status").notNull().default('active'), // 'active' | 'inactive'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertBatchSchema = createInsertSchema(batches).omit({ id: true, createdAt: true });
export type InsertBatch = z.infer<typeof insertBatchSchema>;
export type Batch = typeof batches.$inferSelect;

// Mentors table  
export const mentors = pgTable("mentors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  batchId: varchar("batch_id").references(() => batches.id),
  organizationId: text("organization_id").notNull().unique(),
  name: text("name").notNull(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  specialization: text("specialization"),
  status: text("status").notNull().default('active'), // 'active' | 'inactive'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMentorSchema = createInsertSchema(mentors).omit({ id: true, createdAt: true });
export type InsertMentor = z.infer<typeof insertMentorSchema>;
export type Mentor = typeof mentors.$inferSelect;

// Mentees table
export const mentees = pgTable("mentees", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  batchId: varchar("batch_id").references(() => batches.id),
  organizationId: text("organization_id").notNull().unique(),
  name: text("name").notNull(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  status: text("status").notNull().default('active'), // 'active' | 'inactive'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMenteeSchema = createInsertSchema(mentees).omit({ id: true, createdAt: true });
export type InsertMentee = z.infer<typeof insertMenteeSchema>;
export type Mentee = typeof mentees.$inferSelect;

// Programs table
export const programs = pgTable("programs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  batchId: varchar("batch_id").references(() => batches.id),
  name: text("name").notNull(),
  description: text("description"),
  status: text("status").notNull().default('active'), // 'active' | 'inactive' | 'completed'
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProgramSchema = createInsertSchema(programs).omit({ id: true, createdAt: true });
export type InsertProgram = z.infer<typeof insertProgramSchema>;
export type Program = typeof programs.$inferSelect;

// Program Mentors (many-to-many relationship)
export const programMentors = pgTable("program_mentors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  programId: varchar("program_id").notNull().references(() => programs.id),
  mentorId: varchar("mentor_id").notNull().references(() => mentors.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProgramMentorSchema = createInsertSchema(programMentors).omit({ id: true, createdAt: true });
export type InsertProgramMentor = z.infer<typeof insertProgramMentorSchema>;
export type ProgramMentor = typeof programMentors.$inferSelect;

// Program Mentees (many-to-many relationship)
export const programMentees = pgTable("program_mentees", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  programId: varchar("program_id").notNull().references(() => programs.id),
  menteeId: varchar("mentee_id").notNull().references(() => mentees.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProgramMenteeSchema = createInsertSchema(programMentees).omit({ id: true, createdAt: true });
export type InsertProgramMentee = z.infer<typeof insertProgramMenteeSchema>;
export type ProgramMentee = typeof programMentees.$inferSelect;

// 1-to-1 Pairings table
export const oneToOnePairings = pgTable("one_to_one_pairings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  mentorId: varchar("mentor_id").notNull().references(() => mentors.id),
  menteeId: varchar("mentee_id").notNull().references(() => mentees.id),
  status: text("status").notNull().default('active'), // 'active' | 'inactive' | 'completed'
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertOneToOnePairingSchema = createInsertSchema(oneToOnePairings).omit({ id: true, createdAt: true });
export type InsertOneToOnePairing = z.infer<typeof insertOneToOnePairingSchema>;
export type OneToOnePairing = typeof oneToOnePairings.$inferSelect;

// Tasks table
export const tasks = pgTable("tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type").notNull(), // 'program' | 'one_to_one' | 'personal'
  programId: varchar("program_id").references(() => programs.id),
  oneToOnePairingId: varchar("one_to_one_pairing_id").references(() => oneToOnePairings.id),
  assignedToMentorId: varchar("assigned_to_mentor_id").references(() => mentors.id),
  assignedToMenteeId: varchar("assigned_to_mentee_id").references(() => mentees.id),
  assignedByMentorId: varchar("assigned_by_mentor_id").references(() => mentors.id),
  status: text("status").notNull().default('todo'), // 'todo' | 'in_progress' | 'completed' | 'blocked'
  priority: text("priority").notNull().default('medium'), // 'low' | 'medium' | 'high'
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTaskSchema = createInsertSchema(tasks).omit({ id: true, createdAt: true });
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Task = typeof tasks.$inferSelect;
