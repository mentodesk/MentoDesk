import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertCollegeSchema,
  insertCollegeAdminSchema,
  insertBatchSchema,
  insertMentorSchema,
  insertMenteeSchema,
  insertProgramSchema,
  insertOneToOnePairingSchema,
  insertTaskSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Seed data endpoint
  app.post("/api/seed", async (req, res) => {
    try {
      await storage.seedDemoData();
      res.json({ message: "Seed data created successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to seed data" });
    }
  });

  // Colleges
  app.get("/api/colleges", async (req, res) => {
    const colleges = await storage.getAllColleges();
    res.json(colleges);
  });

  app.get("/api/colleges/:id", async (req, res) => {
    const college = await storage.getCollege(req.params.id);
    if (!college) {
      return res.status(404).json({ error: "College not found" });
    }
    res.json(college);
  });

  app.post("/api/colleges", async (req, res) => {
    try {
      const data = insertCollegeSchema.parse(req.body);
      const college = await storage.createCollege(data);
      res.status(201).json(college);
    } catch (error) {
      res.status(400).json({ error: "Invalid college data" });
    }
  });

  app.patch("/api/colleges/:id", async (req, res) => {
    try {
      const data = insertCollegeSchema.partial().parse(req.body);
      const college = await storage.updateCollege(req.params.id, data);
      if (!college) {
        return res.status(404).json({ error: "College not found" });
      }
      res.json(college);
    } catch (error) {
      res.status(400).json({ error: "Invalid college data" });
    }
  });

  // College Admins
  app.get("/api/colleges/:collegeId/admins", async (req, res) => {
    const admins = await storage.getCollegeAdmins(req.params.collegeId);
    res.json(admins);
  });

  app.post("/api/college-admins", async (req, res) => {
    try {
      const data = insertCollegeAdminSchema.parse(req.body);
      const admin = await storage.createCollegeAdmin(data);
      res.status(201).json(admin);
    } catch (error) {
      res.status(400).json({ error: "Invalid admin data" });
    }
  });

  app.patch("/api/college-admins/:id", async (req, res) => {
    try {
      const data = insertCollegeAdminSchema.partial().parse(req.body);
      const admin = await storage.updateCollegeAdmin(req.params.id, data);
      if (!admin) {
        return res.status(404).json({ error: "Admin not found" });
      }
      res.json(admin);
    } catch (error) {
      res.status(400).json({ error: "Invalid admin data" });
    }
  });

  // Batches
  app.get("/api/colleges/:collegeId/batches", async (req, res) => {
    const batches = await storage.getBatches(req.params.collegeId);
    res.json(batches);
  });

  app.post("/api/batches", async (req, res) => {
    try {
      const data = insertBatchSchema.parse(req.body);
      const batch = await storage.createBatch(data);
      res.status(201).json(batch);
    } catch (error) {
      res.status(400).json({ error: "Invalid batch data" });
    }
  });

  app.patch("/api/batches/:id", async (req, res) => {
    try {
      const data = insertBatchSchema.partial().parse(req.body);
      const batch = await storage.updateBatch(req.params.id, data);
      if (!batch) {
        return res.status(404).json({ error: "Batch not found" });
      }
      res.json(batch);
    } catch (error) {
      res.status(400).json({ error: "Invalid batch data" });
    }
  });

  // Mentors
  app.get("/api/colleges/:collegeId/mentors", async (req, res) => {
    const batchId = req.query.batchId as string | undefined;
    const mentors = await storage.getMentors(req.params.collegeId, batchId);
    res.json(mentors);
  });

  app.get("/api/mentors/:id", async (req, res) => {
    const mentor = await storage.getMentor(req.params.id);
    if (!mentor) {
      return res.status(404).json({ error: "Mentor not found" });
    }
    res.json(mentor);
  });

  app.post("/api/mentors", async (req, res) => {
    try {
      const data = insertMentorSchema.parse(req.body);
      const mentor = await storage.createMentor(data);
      res.status(201).json(mentor);
    } catch (error) {
      res.status(400).json({ error: "Invalid mentor data" });
    }
  });

  app.patch("/api/mentors/:id", async (req, res) => {
    try {
      const data = insertMentorSchema.partial().parse(req.body);
      const mentor = await storage.updateMentor(req.params.id, data);
      if (!mentor) {
        return res.status(404).json({ error: "Mentor not found" });
      }
      res.json(mentor);
    } catch (error) {
      res.status(400).json({ error: "Invalid mentor data" });
    }
  });

  app.delete("/api/mentors/:id", async (req, res) => {
    const deleted = await storage.deleteMentor(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Mentor not found" });
    }
    res.status(204).send();
  });

  // Mentees
  app.get("/api/colleges/:collegeId/mentees", async (req, res) => {
    const batchId = req.query.batchId as string | undefined;
    const mentees = await storage.getMentees(req.params.collegeId, batchId);
    res.json(mentees);
  });

  app.get("/api/mentees/:id", async (req, res) => {
    const mentee = await storage.getMentee(req.params.id);
    if (!mentee) {
      return res.status(404).json({ error: "Mentee not found" });
    }
    res.json(mentee);
  });

  app.post("/api/mentees", async (req, res) => {
    try {
      const data = insertMenteeSchema.parse(req.body);
      const mentee = await storage.createMentee(data);
      res.status(201).json(mentee);
    } catch (error) {
      res.status(400).json({ error: "Invalid mentee data" });
    }
  });

  app.patch("/api/mentees/:id", async (req, res) => {
    try {
      const data = insertMenteeSchema.partial().parse(req.body);
      const mentee = await storage.updateMentee(req.params.id, data);
      if (!mentee) {
        return res.status(404).json({ error: "Mentee not found" });
      }
      res.json(mentee);
    } catch (error) {
      res.status(400).json({ error: "Invalid mentee data" });
    }
  });

  app.delete("/api/mentees/:id", async (req, res) => {
    const deleted = await storage.deleteMentee(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Mentee not found" });
    }
    res.status(204).send();
  });

  // Programs
  app.get("/api/colleges/:collegeId/programs", async (req, res) => {
    const batchId = req.query.batchId as string | undefined;
    const programs = await storage.getPrograms(req.params.collegeId, batchId);
    res.json(programs);
  });

  app.get("/api/programs/:id", async (req, res) => {
    const program = await storage.getProgram(req.params.id);
    if (!program) {
      return res.status(404).json({ error: "Program not found" });
    }
    res.json(program);
  });

  app.post("/api/programs", async (req, res) => {
    try {
      const data = insertProgramSchema.parse(req.body);
      const program = await storage.createProgram(data);
      res.status(201).json(program);
    } catch (error) {
      res.status(400).json({ error: "Invalid program data" });
    }
  });

  app.patch("/api/programs/:id", async (req, res) => {
    try {
      const data = insertProgramSchema.partial().parse(req.body);
      const program = await storage.updateProgram(req.params.id, data);
      if (!program) {
        return res.status(404).json({ error: "Program not found" });
      }
      res.json(program);
    } catch (error) {
      res.status(400).json({ error: "Invalid program data" });
    }
  });

  // 1-to-1 Pairings
  app.get("/api/colleges/:collegeId/one-to-one-pairings", async (req, res) => {
    const pairings = await storage.getOneToOnePairings(req.params.collegeId);
    res.json(pairings);
  });

  app.get("/api/mentors/:mentorId/one-to-one-pairings", async (req, res) => {
    const pairings = await storage.getPairingsByMentor(req.params.mentorId);
    res.json(pairings);
  });

  app.get("/api/mentees/:menteeId/one-to-one-pairings", async (req, res) => {
    const pairings = await storage.getPairingsByMentee(req.params.menteeId);
    res.json(pairings);
  });

  app.post("/api/one-to-one-pairings", async (req, res) => {
    try {
      const data = insertOneToOnePairingSchema.parse(req.body);
      const pairing = await storage.createOneToOnePairing(data);
      res.status(201).json(pairing);
    } catch (error) {
      res.status(400).json({ error: "Invalid pairing data" });
    }
  });

  app.patch("/api/one-to-one-pairings/:id", async (req, res) => {
    try {
      const data = insertOneToOnePairingSchema.partial().parse(req.body);
      const pairing = await storage.updateOneToOnePairing(req.params.id, data);
      if (!pairing) {
        return res.status(404).json({ error: "Pairing not found" });
      }
      res.json(pairing);
    } catch (error) {
      res.status(400).json({ error: "Invalid pairing data" });
    }
  });

  // Tasks
  app.get("/api/colleges/:collegeId/tasks", async (req, res) => {
    const filters = {
      type: req.query.type as string | undefined,
      programId: req.query.programId as string | undefined,
      oneToOnePairingId: req.query.oneToOnePairingId as string | undefined,
      assignedToMentorId: req.query.assignedToMentorId as string | undefined,
      assignedToMenteeId: req.query.assignedToMenteeId as string | undefined,
      status: req.query.status as string | undefined,
    };
    const tasks = await storage.getTasks(req.params.collegeId, filters);
    res.json(tasks);
  });

  app.get("/api/tasks/:id", async (req, res) => {
    const task = await storage.getTask(req.params.id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json(task);
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const data = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(data);
      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ error: "Invalid task data" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const data = insertTaskSchema.partial().parse(req.body);
      const task = await storage.updateTask(req.params.id, data);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(400).json({ error: "Invalid task data" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    const deleted = await storage.deleteTask(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(204).send();
  });

  const httpServer = createServer(app);
  return httpServer;
}
