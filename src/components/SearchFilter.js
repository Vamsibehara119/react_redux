import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters } from '../redux/slices/studentSlice';
import { DEPARTMENT_OPTIONS, GRADE_OPTIONS, STATUS_OPTIONS } from '../constants/studentConstants';

const SearchFilter = () => {
  const dispatch = useDispatch();
  const filters = useSelector(state => state.students.filters);

  const handleFilterChange = (key, value) => {
    dispatch(setFilters({ [key]: value }));
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f5f5f5', 
      borderRadius: '8px',
      marginBottom: '20px'
    }}>
      <h3>Filter & Search Students</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
        <div>
          <label>Search: </label>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={filters.searchTerm}
            onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        
        <div>
          <label>Grade: </label>
          <select
            value={filters.grade}
            onChange={(e) => handleFilterChange('grade', e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="">All Grades</option>
            {GRADE_OPTIONS.map(grade => (
              <option key={grade} value={grade}>{grade}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label>Department: </label>
          <select
            value={filters.department}
            onChange={(e) => handleFilterChange('department', e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="">All Departments</option>
            {DEPARTMENT_OPTIONS.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label>Status: </label>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="">All Status</option>
            {STATUS_OPTIONS.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;