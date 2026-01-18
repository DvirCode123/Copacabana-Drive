import React from "react";
import "./FilterBar.css";

const FilterBar = ({ filterType, setFilterType, sortOption, setSortOption }) => {
    const getFilterLabel = () => {
        switch (filterType) {
            case 'image': return 'Images';
            case 'text': return 'Text Files';
            default: return 'All Types';
        }
    };

    const isFilterActive = filterType !== 'all';

    const isSortActive = sortOption !== 'name-asc';


    return (
        <div className="d-flex gap-2 align-items-center">
            <div className="dropdown">
                <button 
                    className={`custom-filter-btn dropdown-toggle ${isFilterActive ? 'active-state' : ''}`}
                    type="button" 
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="true"
                >
                    <i className={`bi ${filterType === 'all' ? 'bi-funnel' : 'bi-funnel-fill'}`}></i> 
                    <span>{getFilterLabel()}</span>
                </button>
                
                <ul className="dropdown-menu custom-dropdown-menu shadow-sm">
                    <li>
                        <button 
                            className={`custom-dropdown-item ${filterType === 'all' ? 'active' : ''}`} 
                            onClick={() => setFilterType('all')}
                            type="button"
                        >
                            All Types
                            {filterType === 'all' && <i className="bi bi-check-lg"></i>}
                        </button>
                    </li>
                    <li>
                        <button 
                            className={`custom-dropdown-item ${filterType === 'image' ? 'active' : ''}`} 
                            onClick={() => setFilterType('image')}
                            type="button"
                        >
                            Images
                            {filterType === 'image' && <i className="bi bi-check-lg"></i>}
                        </button>
                    </li>
                    <li>
                        <button 
                            className={`custom-dropdown-item ${filterType === 'text' ? 'active' : ''}`} 
                            onClick={() => setFilterType('text')}
                            type="button"
                        >
                            Text Files
                            {filterType === 'text' && <i className="bi bi-check-lg"></i>}
                        </button>
                    </li>
                </ul>
            </div>

            <div className="dropdown">
                <button 
                    className={`custom-filter-btn dropdown-toggle ${isSortActive ? 'active-state' : ''}`} 
                    type="button" 
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="true"
                >
                    <i className="bi bi-arrow-down-up"></i> 
                    <span>Sort</span>
                </button>
                
                <ul className="dropdown-menu custom-dropdown-menu shadow-sm dropdown-menu-end">
                    <li><h6 className="dropdown-header small text-muted text-uppercase">By Name</h6></li>
                    <li>
                        <button className={`custom-dropdown-item ${sortOption === 'name-asc' ? 'active' : ''}`} onClick={() => setSortOption('name-asc')} type="button">
                            Name (A-Z)
                            {sortOption === 'name-asc' && <i className="bi bi-check-lg"></i>}
                        </button>
                    </li>
                    <li>
                        <button className={`custom-dropdown-item ${sortOption === 'name-desc' ? 'active' : ''}`} onClick={() => setSortOption('name-desc')} type="button">
                            Name (Z-A)
                            {sortOption === 'name-desc' && <i className="bi bi-check-lg"></i>}
                        </button>
                    </li>
                    
                    <li><hr className="dropdown-divider" /></li>
                    
                    <li><h6 className="dropdown-header small text-muted text-uppercase">By Date</h6></li>
                    <li>
                        <button className={`custom-dropdown-item ${sortOption === 'date-desc' ? 'active' : ''}`} onClick={() => setSortOption('date-desc')} type="button">
                            Newest First
                            {sortOption === 'date-desc' && <i className="bi bi-check-lg"></i>}
                        </button>
                    </li>
                    <li>
                        <button className={`custom-dropdown-item ${sortOption === 'date-asc' ? 'active' : ''}`} onClick={() => setSortOption('date-asc')} type="button">
                            Oldest First
                            {sortOption === 'date-asc' && <i className="bi bi-check-lg"></i>}
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default FilterBar