import { 
  type User, 
  type InsertUser,
  type College,
  type InsertCollege,
  type CollegeAdmin,
  type InsertCollegeAdmin,
  type Batch,
  type InsertBatch,
  type Mentor,
  type InsertMentor,
  type Mentee,
  type InsertMentee,
  type Program,
  type InsertProgram,
  type OneToOnePairing,
  type InsertOneToOnePairing,
  type Task,
  type InsertTask
} from "@shared/schema";
import { randomUUID } from "crypto";

// Storage interface with CRUD methods for all entities
export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Colleges
  getAllColleges(): Promise<College[]>;
  getCollege(id: string): Promise<College | undefined>;
  getCollegeByCode(code: string): Promise<College | undefined>;
  createCollege(college: InsertCollege): Promise<College>;
  updateCollege(id: string, college: Partial<InsertCollege>): Promise<College | undefined>;

  // College Admins
  getCollegeAdmins(collegeId: string): Promise<CollegeAdmin[]>;
  getCollegeAdmin(id: string): Promise<CollegeAdmin | undefined>;
  getCollegeAdminByUsername(username: string): Promise<CollegeAdmin | undefined>;
  createCollegeAdmin(admin: InsertCollegeAdmin): Promise<CollegeAdmin>;
  updateCollegeAdmin(id: string, admin: Partial<InsertCollegeAdmin>): Promise<CollegeAdmin | undefined>;

  // Batches
  getBatches(collegeId: string): Promise<Batch[]>;
  getBatch(id: string): Promise<Batch | undefined>;
  createBatch(batch: InsertBatch): Promise<Batch>;
  updateBatch(id: string, batch: Partial<InsertBatch>): Promise<Batch | undefined>;

  // Mentors
  getMentors(collegeId: string, batchId?: string): Promise<Mentor[]>;
  getMentor(id: string): Promise<Mentor | undefined>;
  getMentorByUsername(username: string): Promise<Mentor | undefined>;
  createMentor(mentor: InsertMentor): Promise<Mentor>;
  updateMentor(id: string, mentor: Partial<InsertMentor>): Promise<Mentor | undefined>;
  deleteMentor(id: string): Promise<boolean>;

  // Mentees
  getMentees(collegeId: string, batchId?: string): Promise<Mentee[]>;
  getMentee(id: string): Promise<Mentee | undefined>;
  getMenteeByUsername(username: string): Promise<Mentee | undefined>;
  createMentee(mentee: InsertMentee): Promise<Mentee>;
  updateMentee(id: string, mentee: Partial<InsertMentee>): Promise<Mentee | undefined>;
  deleteMentee(id: string): Promise<boolean>;

  // Programs
  getPrograms(collegeId: string, batchId?: string): Promise<Program[]>;
  getProgram(id: string): Promise<Program | undefined>;
  createProgram(program: InsertProgram): Promise<Program>;
  updateProgram(id: string, program: Partial<InsertProgram>): Promise<Program | undefined>;

  // 1-to-1 Pairings
  getOneToOnePairings(collegeId: string): Promise<OneToOnePairing[]>;
  getPairingsByMentor(mentorId: string): Promise<OneToOnePairing[]>;
  getPairingsByMentee(menteeId: string): Promise<OneToOnePairing[]>;
  getOneToOnePairing(id: string): Promise<OneToOnePairing | undefined>;
  createOneToOnePairing(pairing: InsertOneToOnePairing): Promise<OneToOnePairing>;
  updateOneToOnePairing(id: string, pairing: Partial<InsertOneToOnePairing>): Promise<OneToOnePairing | undefined>;

  // Tasks
  getTasks(collegeId: string, filters?: {
    type?: string;
    programId?: string;
    oneToOnePairingId?: string;
    assignedToMentorId?: string;
    assignedToMenteeId?: string;
    status?: string;
  }): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<InsertTask>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private colleges: Map<string, College>;
  private collegeAdmins: Map<string, CollegeAdmin>;
  private batches: Map<string, Batch>;
  private mentors: Map<string, Mentor>;
  private mentees: Map<string, Mentee>;
  private programs: Map<string, Program>;
  private oneToOnePairings: Map<string, OneToOnePairing>;
  private tasks: Map<string, Task>;

  constructor() {
    this.users = new Map();
    this.colleges = new Map();
    this.collegeAdmins = new Map();
    this.batches = new Map();
    this.mentors = new Map();
    this.mentees = new Map();
    this.programs = new Map();
    this.oneToOnePairings = new Map();
    this.tasks = new Map();
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Colleges
  async getAllColleges(): Promise<College[]> {
    return Array.from(this.colleges.values());
  }

  async getCollege(id: string): Promise<College | undefined> {
    return this.colleges.get(id);
  }

  async getCollegeByCode(code: string): Promise<College | undefined> {
    return Array.from(this.colleges.values()).find(c => c.code === code);
  }

  async createCollege(insertCollege: InsertCollege): Promise<College> {
    const id = randomUUID();
    const college: College = { 
      name: insertCollege.name,
      code: insertCollege.code,
      logo: insertCollege.logo || null,
      status: insertCollege.status || 'active',
      id,
      createdAt: new Date()
    };
    this.colleges.set(id, college);
    return college;
  }

  async updateCollege(id: string, update: Partial<InsertCollege>): Promise<College | undefined> {
    const college = this.colleges.get(id);
    if (!college) return undefined;
    const updated = { ...college, ...update };
    this.colleges.set(id, updated);
    return updated;
  }

  // College Admins
  async getCollegeAdmins(collegeId: string): Promise<CollegeAdmin[]> {
    return Array.from(this.collegeAdmins.values()).filter(a => a.collegeId === collegeId);
  }

  async getCollegeAdmin(id: string): Promise<CollegeAdmin | undefined> {
    return this.collegeAdmins.get(id);
  }

  async getCollegeAdminByUsername(username: string): Promise<CollegeAdmin | undefined> {
    return Array.from(this.collegeAdmins.values()).find(a => a.username === username);
  }

  async createCollegeAdmin(insertAdmin: InsertCollegeAdmin): Promise<CollegeAdmin> {
    const id = randomUUID();
    const admin: CollegeAdmin = {
      collegeId: insertAdmin.collegeId,
      organizationId: insertAdmin.organizationId,
      name: insertAdmin.name,
      username: insertAdmin.username,
      password: insertAdmin.password,
      email: insertAdmin.email,
      phone: insertAdmin.phone || null,
      id,
      createdAt: new Date()
    };
    this.collegeAdmins.set(id, admin);
    return admin;
  }

  async updateCollegeAdmin(id: string, update: Partial<InsertCollegeAdmin>): Promise<CollegeAdmin | undefined> {
    const admin = this.collegeAdmins.get(id);
    if (!admin) return undefined;
    const updated = { ...admin, ...update };
    this.collegeAdmins.set(id, updated);
    return updated;
  }

  // Batches
  async getBatches(collegeId: string): Promise<Batch[]> {
    return Array.from(this.batches.values()).filter(b => b.collegeId === collegeId);
  }

  async getBatch(id: string): Promise<Batch | undefined> {
    return this.batches.get(id);
  }

  async createBatch(insertBatch: InsertBatch): Promise<Batch> {
    const id = randomUUID();
    const batch: Batch = {
      collegeId: insertBatch.collegeId,
      name: insertBatch.name,
      year: insertBatch.year,
      status: insertBatch.status || 'active',
      id,
      createdAt: new Date()
    };
    this.batches.set(id, batch);
    return batch;
  }

  async updateBatch(id: string, update: Partial<InsertBatch>): Promise<Batch | undefined> {
    const batch = this.batches.get(id);
    if (!batch) return undefined;
    const updated = { ...batch, ...update };
    this.batches.set(id, updated);
    return updated;
  }

  // Mentors
  async getMentors(collegeId: string, batchId?: string): Promise<Mentor[]> {
    let mentors = Array.from(this.mentors.values()).filter(m => m.collegeId === collegeId);
    if (batchId) {
      mentors = mentors.filter(m => m.batchId === batchId);
    }
    return mentors;
  }

  async getMentor(id: string): Promise<Mentor | undefined> {
    return this.mentors.get(id);
  }

  async getMentorByUsername(username: string): Promise<Mentor | undefined> {
    return Array.from(this.mentors.values()).find(m => m.username === username);
  }

  async createMentor(insertMentor: InsertMentor): Promise<Mentor> {
    const id = randomUUID();
    const mentor: Mentor = {
      collegeId: insertMentor.collegeId,
      organizationId: insertMentor.organizationId,
      name: insertMentor.name,
      username: insertMentor.username,
      password: insertMentor.password,
      email: insertMentor.email,
      batchId: insertMentor.batchId || null,
      phone: insertMentor.phone || null,
      specialization: insertMentor.specialization || null,
      status: insertMentor.status || 'active',
      id,
      createdAt: new Date()
    };
    this.mentors.set(id, mentor);
    return mentor;
  }

  async updateMentor(id: string, update: Partial<InsertMentor>): Promise<Mentor | undefined> {
    const mentor = this.mentors.get(id);
    if (!mentor) return undefined;
    const updated = { ...mentor, ...update };
    this.mentors.set(id, updated);
    return updated;
  }

  async deleteMentor(id: string): Promise<boolean> {
    return this.mentors.delete(id);
  }

  // Mentees
  async getMentees(collegeId: string, batchId?: string): Promise<Mentee[]> {
    let mentees = Array.from(this.mentees.values()).filter(m => m.collegeId === collegeId);
    if (batchId) {
      mentees = mentees.filter(m => m.batchId === batchId);
    }
    return mentees;
  }

  async getMentee(id: string): Promise<Mentee | undefined> {
    return this.mentees.get(id);
  }

  async getMenteeByUsername(username: string): Promise<Mentee | undefined> {
    return Array.from(this.mentees.values()).find(m => m.username === username);
  }

  async createMentee(insertMentee: InsertMentee): Promise<Mentee> {
    const id = randomUUID();
    const mentee: Mentee = {
      collegeId: insertMentee.collegeId,
      organizationId: insertMentee.organizationId,
      name: insertMentee.name,
      username: insertMentee.username,
      password: insertMentee.password,
      email: insertMentee.email,
      batchId: insertMentee.batchId || null,
      phone: insertMentee.phone || null,
      status: insertMentee.status || 'active',
      id,
      createdAt: new Date()
    };
    this.mentees.set(id, mentee);
    return mentee;
  }

  async updateMentee(id: string, update: Partial<InsertMentee>): Promise<Mentee | undefined> {
    const mentee = this.mentees.get(id);
    if (!mentee) return undefined;
    const updated = { ...mentee, ...update };
    this.mentees.set(id, updated);
    return updated;
  }

  async deleteMentee(id: string): Promise<boolean> {
    return this.mentees.delete(id);
  }

  // Programs
  async getPrograms(collegeId: string, batchId?: string): Promise<Program[]> {
    let programs = Array.from(this.programs.values()).filter(p => p.collegeId === collegeId);
    if (batchId) {
      programs = programs.filter(p => p.batchId === batchId);
    }
    return programs;
  }

  async getProgram(id: string): Promise<Program | undefined> {
    return this.programs.get(id);
  }

  async createProgram(insertProgram: InsertProgram): Promise<Program> {
    const id = randomUUID();
    const program: Program = {
      collegeId: insertProgram.collegeId,
      name: insertProgram.name,
      batchId: insertProgram.batchId || null,
      description: insertProgram.description || null,
      status: insertProgram.status || 'active',
      startDate: insertProgram.startDate || null,
      endDate: insertProgram.endDate || null,
      id,
      createdAt: new Date()
    };
    this.programs.set(id, program);
    return program;
  }

  async updateProgram(id: string, update: Partial<InsertProgram>): Promise<Program | undefined> {
    const program = this.programs.get(id);
    if (!program) return undefined;
    const updated = { ...program, ...update };
    this.programs.set(id, updated);
    return updated;
  }

  // 1-to-1 Pairings
  async getOneToOnePairings(collegeId: string): Promise<OneToOnePairing[]> {
    return Array.from(this.oneToOnePairings.values()).filter(p => p.collegeId === collegeId);
  }

  async getPairingsByMentor(mentorId: string): Promise<OneToOnePairing[]> {
    return Array.from(this.oneToOnePairings.values()).filter(p => p.mentorId === mentorId);
  }

  async getPairingsByMentee(menteeId: string): Promise<OneToOnePairing[]> {
    return Array.from(this.oneToOnePairings.values()).filter(p => p.menteeId === menteeId);
  }

  async getOneToOnePairing(id: string): Promise<OneToOnePairing | undefined> {
    return this.oneToOnePairings.get(id);
  }

  async createOneToOnePairing(insertPairing: InsertOneToOnePairing): Promise<OneToOnePairing> {
    const id = randomUUID();
    const pairing: OneToOnePairing = {
      collegeId: insertPairing.collegeId,
      mentorId: insertPairing.mentorId,
      menteeId: insertPairing.menteeId,
      startDate: insertPairing.startDate,
      status: insertPairing.status || 'active',
      endDate: insertPairing.endDate || null,
      id,
      createdAt: new Date()
    };
    this.oneToOnePairings.set(id, pairing);
    return pairing;
  }

  async updateOneToOnePairing(id: string, update: Partial<InsertOneToOnePairing>): Promise<OneToOnePairing | undefined> {
    const pairing = this.oneToOnePairings.get(id);
    if (!pairing) return undefined;
    const updated = { ...pairing, ...update };
    this.oneToOnePairings.set(id, updated);
    return updated;
  }

  // Tasks
  async getTasks(collegeId: string, filters?: {
    type?: string;
    programId?: string;
    oneToOnePairingId?: string;
    assignedToMentorId?: string;
    assignedToMenteeId?: string;
    status?: string;
  }): Promise<Task[]> {
    let tasks = Array.from(this.tasks.values()).filter(t => t.collegeId === collegeId);
    
    if (filters) {
      if (filters.type) tasks = tasks.filter(t => t.type === filters.type);
      if (filters.programId) tasks = tasks.filter(t => t.programId === filters.programId);
      if (filters.oneToOnePairingId) tasks = tasks.filter(t => t.oneToOnePairingId === filters.oneToOnePairingId);
      if (filters.assignedToMentorId) tasks = tasks.filter(t => t.assignedToMentorId === filters.assignedToMentorId);
      if (filters.assignedToMenteeId) tasks = tasks.filter(t => t.assignedToMenteeId === filters.assignedToMenteeId);
      if (filters.status) tasks = tasks.filter(t => t.status === filters.status);
    }
    
    return tasks;
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      collegeId: insertTask.collegeId,
      title: insertTask.title,
      type: insertTask.type,
      description: insertTask.description || null,
      programId: insertTask.programId || null,
      oneToOnePairingId: insertTask.oneToOnePairingId || null,
      assignedToMentorId: insertTask.assignedToMentorId || null,
      assignedToMenteeId: insertTask.assignedToMenteeId || null,
      assignedByMentorId: insertTask.assignedByMentorId || null,
      status: insertTask.status || 'todo',
      priority: insertTask.priority || 'medium',
      dueDate: insertTask.dueDate || null,
      completedAt: insertTask.completedAt || null,
      id,
      createdAt: new Date()
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, update: Partial<InsertTask>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    const updated = { ...task, ...update };
    if (update.status === 'completed' && !updated.completedAt) {
      updated.completedAt = new Date();
    }
    this.tasks.set(id, updated);
    return updated;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  // Seed helper method for demo purposes - clears all data and populates with fixed IDs
  async seedDemoData(): Promise<void> {
    // Clear all existing data
    this.users.clear();
    this.colleges.clear();
    this.collegeAdmins.clear();
    this.batches.clear();
    this.mentors.clear();
    this.mentees.clear();
    this.programs.clear();
    this.oneToOnePairings.clear();
    this.tasks.clear();

    const COLLEGE_ID = 'college-1';
    const MENTOR_1_ID = 'mentor-1';
    const MENTOR_2_ID = 'mentor-2';
    const MENTEE_1_ID = 'mentee-1';
    const MENTEE_2_ID = 'mentee-2';

    // Create entities with fixed IDs
    this.colleges.set(COLLEGE_ID, {
      id: COLLEGE_ID,
      name: "Tech University",
      code: "TECH",
      status: "active",
      logo: null,
      createdAt: new Date()
    });

    this.collegeAdmins.set('admin-1', {
      id: 'admin-1',
      collegeId: COLLEGE_ID,
      organizationId: "TECH-ADM-001",
      name: "Dr. Sarah Admin",
      username: "sarah.admin",
      password: "password123",
      email: "sarah.admin@tech.edu",
      phone: "+1234567890",
      createdAt: new Date()
    });

    this.mentors.set(MENTOR_1_ID, {
      id: MENTOR_1_ID,
      collegeId: COLLEGE_ID,
      organizationId: "TECH-MENT-001",
      name: "Dr. Alice Mentor",
      username: "alice.mentor",
      password: "password123",
      email: "alice@tech.edu",
      status: "active",
      phone: "+1234567891",
      batchId: null,
      specialization: "Computer Science",
      createdAt: new Date()
    });

    this.mentors.set(MENTOR_2_ID, {
      id: MENTOR_2_ID,
      collegeId: COLLEGE_ID,
      organizationId: "TECH-MENT-002",
      name: "Prof. Bob Teacher",
      username: "bob.teacher",
      password: "password123",
      email: "bob@tech.edu",
      status: "active",
      phone: "+1234567892",
      batchId: null,
      specialization: "Data Science",
      createdAt: new Date()
    });

    this.mentees.set(MENTEE_1_ID, {
      id: MENTEE_1_ID,
      collegeId: COLLEGE_ID,
      organizationId: "TECH-STU-001",
      name: "Emma Student",
      username: "emma.student",
      password: "password123",
      email: "emma@tech.edu",
      status: "active",
      phone: "+1234567893",
      batchId: null,
      createdAt: new Date()
    });

    this.mentees.set(MENTEE_2_ID, {
      id: MENTEE_2_ID,
      collegeId: COLLEGE_ID,
      organizationId: "TECH-STU-002",
      name: "Frank Learner",
      username: "frank.learner",
      password: "password123",
      email: "frank@tech.edu",
      status: "active",
      phone: "+1234567894",
      batchId: null,
      createdAt: new Date()
    });

    this.oneToOnePairings.set('pairing-1', {
      id: 'pairing-1',
      collegeId: COLLEGE_ID,
      mentorId: MENTOR_1_ID,
      menteeId: MENTEE_1_ID,
      status: "active",
      startDate: new Date('2025-01-15'),
      endDate: null,
      createdAt: new Date()
    });

    this.oneToOnePairings.set('pairing-2', {
      id: 'pairing-2',
      collegeId: COLLEGE_ID,
      mentorId: MENTOR_2_ID,
      menteeId: MENTEE_2_ID,
      status: "active",
      startDate: new Date('2025-01-20'),
      endDate: null,
      createdAt: new Date()
    });

    this.tasks.set('task-1', {
      id: 'task-1',
      collegeId: COLLEGE_ID,
      title: "Prepare quarterly performance reviews",
      description: "Review all mentee progress reports and prepare summary documents",
      type: "personal",
      status: "in_progress",
      priority: "high",
      assignedToMentorId: MENTOR_1_ID,
      assignedToMenteeId: null,
      assignedByMentorId: null,
      programId: null,
      oneToOnePairingId: null,
      dueDate: new Date('2025-11-05'),
      completedAt: null,
      createdAt: new Date()
    });

    this.tasks.set('task-2', {
      id: 'task-2',
      collegeId: COLLEGE_ID,
      title: "Update mentorship guidelines",
      description: "Revise the mentorship best practices guide",
      type: "personal",
      status: "todo",
      priority: "medium",
      assignedToMentorId: MENTOR_1_ID,
      assignedToMenteeId: null,
      assignedByMentorId: null,
      programId: null,
      oneToOnePairingId: null,
      dueDate: new Date('2025-11-10'),
      completedAt: null,
      createdAt: new Date()
    });

    this.tasks.set('task-3', {
      id: 'task-3',
      collegeId: COLLEGE_ID,
      title: "Review task submissions",
      description: "Check pending task submissions from mentees",
      type: "1-to-1",
      status: "todo",
      priority: "high",
      assignedToMentorId: MENTOR_1_ID,
      assignedToMenteeId: null,
      assignedByMentorId: null,
      programId: null,
      oneToOnePairingId: 'pairing-1',
      dueDate: new Date('2025-11-01'),
      completedAt: null,
      createdAt: new Date()
    });
  }
}

export const storage = new MemStorage();
