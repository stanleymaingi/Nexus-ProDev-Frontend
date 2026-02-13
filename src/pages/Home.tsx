import { useJobs } from "../hooks/useJobs";
import JobCard from "../components/JobCard";
import Loader from "../components/Loader";
import FilterPanel from "../components/FilterPanel";

const Home = () => {
    const { filteredJobs, loading } = useJobs(); // 👈 THIS WAS MISSING

    if (loading) {
        return <Loader />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-800 py-16 px-6">
            <div className="max-w-6xl mx-auto">

                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                        Job Board
                    </h1>
                    <p className="text-blue-200 mt-3 text-lg">
                        Discover opportunities that match your skills
                    </p>
                </div>

                <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8">

                    <div className="mb-8">
                        <FilterPanel />
                    </div>

                    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {filteredJobs.map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Home;
