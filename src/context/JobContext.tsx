// src/context/JobContext.tsx
import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Job } from "../types/job";
import { fetchJobs } from "../api/jobService";

interface JobContextType {
    jobs: Job[];
    filteredJobs: Job[];
    loading: boolean;
    error: string | null;
    setFilters: (filters: {
        category?: string;
        location?: string;
        experience?: string;
    }) => void;
}

export const JobContext = createContext<JobContextType | undefined>(undefined);

export const JobProvider = ({ children }: { children: ReactNode }) => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchJobs()
            .then((data) => {
                setJobs(data);
                setFilteredJobs(data);
            })
            .catch(() => setError("Failed to fetch jobs"))
            .finally(() => setLoading(false));
    }, []);

    const setFilters = (filters: {
        category?: string;
        location?: string;
        experience?: string;
    }) => {
        const filtered = jobs.filter(
            (job) =>
                (!filters.category || job.category === filters.category) &&
                (!filters.location || job.location === filters.location) &&
                (!filters.experience || job.experience === filters.experience)
        );
        setFilteredJobs(filtered);
    };

    return (
        <JobContext.Provider
            value={{ jobs, filteredJobs, loading, error, setFilters }}
        >
            {children}
        </JobContext.Provider>
    );
};
