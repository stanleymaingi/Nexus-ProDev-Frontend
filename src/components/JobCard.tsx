import type { Job } from "../types/job";

interface Props {
    job: Job;
}

const JobCard = ({ job }: Props) => (
    <div className="bg-white p-4 shadow rounded">
        <h2 className="text-lg font-bold">{job.title}</h2>
        <p>{job.company}</p>
        <p>{job.location}</p>
    </div>
);

export default JobCard; // ✅ default export
