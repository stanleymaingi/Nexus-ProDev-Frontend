import type { Job } from "../types/job";

interface Props {
    job: Job;
}

const JobCard = ({ job }: Props) => (
    <div className="job-card">
        <h2 className="job-title">{job.title}</h2>
        <p className="job-company">{job.company}</p>
        <p className="job-location">{job.location}</p>
    </div>
);

export default JobCard;
