// src/api/jobService.ts
import type { Job } from "../types/job";
import { mockJobs } from "../data/mockJobs";

export const fetchJobs = async (): Promise<Job[]> => {
    // simulate network delay
    return new Promise((resolve) => setTimeout(() => resolve(mockJobs), 500));
};

export const fetchJobById = async (id: number): Promise<Job> => {
    const job = mockJobs.find((j) => j.id === id);
    if (!job) throw new Error("Job not found");
    return new Promise((resolve) => setTimeout(() => resolve(job), 500));
};
