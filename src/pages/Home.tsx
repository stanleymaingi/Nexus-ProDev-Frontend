import { useJobs } from "../hooks/useJobs";
import JobCard from "../components/JobCard";
import Loader from "../components/Loader";
import FilterPanel from "../components/FilterPanel";

const Home = () => {
    const { filteredJobs, loading, error } = useJobs();

    if (loading) return <Loader />;
    if (error) return <p>{error}</p>;

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Job Board</h1>
            <FilterPanel />

            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                ))}
            </div>

            {loading && <Loader />}
            {error && <p className="text-red-600 mt-4">{error}</p>}
        </div>

    );
};

export default Home;
