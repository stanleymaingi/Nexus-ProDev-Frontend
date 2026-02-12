// src/data/mockJobs.ts
import type { Job } from "../types/job";

export const mockJobs: Job[] = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "ProDev Inc",
        location: "Remote",
        category: "Software",
        experience: "Entry-Level",
        description: "Build awesome frontend applications with React."
    },
    {
        id: 2,
        title: "Backend Developer",
        company: "TechCorp",
        location: "Nairobi",
        category: "Software",
        experience: "Mid-Level",
        description: "Develop APIs and server-side logic."
    },
    {
        id: 3,
        title: "UI/UX Designer",
        company: "DesignCo",
        location: "Mombasa",
        category: "Design",
        experience: "Senior",
        description: "Design amazing user interfaces and experiences."
    }
];
