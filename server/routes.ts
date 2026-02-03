import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup authentication routes and middleware
  setupAuth(app);

  // LMS Routes
  app.get(api.courses.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const courses = await storage.getCourses();
    res.json(courses);
  });

  app.get(api.courses.get.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const id = Number(req.params.id);
    const course = await storage.getCourse(id);
    
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const lessons = await storage.getCourseLessons(id);
    res.json({ ...course, lessons });
  });

  app.get(api.lessons.get.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const lesson = await storage.getLesson(Number(req.params.id));
    
    if (!lesson) {
      return res.status(404).json({ message: "Lesson not found" });
    }
    
    res.json(lesson);
  });

  // Seed data if empty
  await seedData();

  return httpServer;
}

async function seedData() {
  const courses = await storage.getCourses();
  if (courses.length === 0) {
    console.log("Seeding database...");
    
    const course1 = await storage.createCourse({
      title: "Introduction to Web Development",
      description: "Learn the basics of HTML, CSS, and JavaScript",
      instructorId: null // or seed a user
    });
    
    await storage.createLesson({
      courseId: course1.id,
      title: "HTML Basics",
      content: "HTML stands for HyperText Markup Language...",
      order: 1
    });

    await storage.createLesson({
      courseId: course1.id,
      title: "CSS Styling",
      content: "CSS describes how HTML elements are to be displayed...",
      order: 2
    });

    const course2 = await storage.createCourse({
      title: "Advanced React Patterns",
      description: "Master React hooks, context, and performance optimization",
      instructorId: null
    });

    await storage.createLesson({
      courseId: course2.id,
      title: "Custom Hooks",
      content: "Building your own hooks lets you extract component logic...",
      order: 1
    });
    
    console.log("Seeding complete!");
  }
}
