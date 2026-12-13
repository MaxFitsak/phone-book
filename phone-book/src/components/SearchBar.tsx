import React from 'react';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSave: () => void;
  onLoad: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
  onSave,
  onLoad,
}) => {
  return (
    <div className="top-bar">
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search by last name..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => onSearchChange('')}
            title="Clear search"
          >
            ×
          </button>
        )}
      </div>
      <div className="storage-actions">
        <button type="button" className="btn btn-save-storage" onClick={onSave}>
          Save
        </button>
        <button type="button" className="btn btn-load-storage" onClick={onLoad}>
          Load
        </button>
      </div>
    </div>
  );
};