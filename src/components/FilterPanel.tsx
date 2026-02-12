// src/components/FilterPanel.tsx
import { useContext } from "react";
import { JobContext } from "../context/JobContext";

const FilterPanel = () => {
    const context = useContext(JobContext);
    if (!context) return null;

    const { setFilters } = context;

    return (
        <div className="flex flex-wrap gap-4 mb-6">
            <select className="border-gray-300 rounded-md p-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Categories</option>
                <option>Software</option>
                <option>Design</option>
            </select>

            <select className="border-gray-300 rounded-md p-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Locations</option>
                <option>Remote</option>
                <option>Nairobi</option>
                <option>Mombasa</option>
            </select>

            <select className="border-gray-300 rounded-md p-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Levels</option>
                <option>Entry-Level</option>
                <option>Mid-Level</option>
                <option>Senior</option>
            </select>
        </div>

    );
};

export default FilterPanel;
