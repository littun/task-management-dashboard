import React from 'react';
import type { FilterOptions, Priority, Status } from '../types';
import { Search } from 'lucide-react';

interface FilterBarProps {
  filters: FilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
}

export function FilterBar({ filters, setFilters }: FilterBarProps) {
  return (
    <div className="filters-bar glass">
      <div className="search-input-wrapper">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={filters.searchQuery}
          onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
        />
      </div>

      <select
        className="filter-select"
        value={filters.status}
        onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value as Status | 'All' }))}
      >
        <option value="All">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        className="filter-select"
        value={filters.priority}
        onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value as Priority | 'All' }))}
      >
        <option value="All">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>
  );
}
