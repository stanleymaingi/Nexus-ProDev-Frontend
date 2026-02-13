// src/components/FilterPanel.tsx
import { useContext } from "react";
import { JobContext } from "../context/JobContext";

const FilterPanel = () => {
    const context = useContext(JobContext);
    if (!context) return null;

    const { setFilters } = context;

    return (
        <div className="filters-container">
            <select className="filter-select">
                <option>All Categories</option>
                <option>Software</option>
                <option>Design</option>
            </select>

            <select className="filter-select">
                <option>All Locations</option>
                <option>Remote</option>
                <option>Nairobi</option>
                <option>Mombasa</option>
            </select>

            <select className="filter-select">
                <option>All Levels</option>
                <option>Entry-Level</option>
                <option>Mid-Level</option>
                <option>Senior</option>
            </select>
        </div>
    );
};

export default FilterPanel;
