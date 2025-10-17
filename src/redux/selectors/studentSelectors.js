import { createSelector } from '@reduxjs/toolkit';

// Basic selectors
export const selectAllStudents = (state) => state.students.students;
export const selectFilters = (state) => state.students.filters;
export const selectSort = (state) => ({
  sortBy: state.students.sortBy,
  sortOrder: state.students.sortOrder
});

// Memoized selectors
export const selectFilteredStudents = createSelector(
  [selectAllStudents, selectFilters],
  (students, filters) => {
    return students.filter(student => {
      const matchesGrade = !filters.grade || student.grade === filters.grade;
      const matchesDepartment = !filters.department || student.department === filters.department;
      const matchesStatus = !filters.status || student.status === filters.status;
      const matchesSearch = !filters.searchTerm || 
        student.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(filters.searchTerm.toLowerCase());

      return matchesGrade && matchesDepartment && matchesStatus && matchesSearch;
    });
  }
);

export const selectSortedStudents = createSelector(
  [selectFilteredStudents, selectSort],
  (students, sort) => {
    return [...students].sort((a, b) => {
      let aValue = a[sort.sortBy];
      let bValue = b[sort.sortBy];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (aValue < bValue) return sort.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sort.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }
);

export const selectStudentById = createSelector(
  [selectAllStudents, (state, studentId) => studentId],
  (students, studentId) => students.find(student => student.id === studentId)
);

export const selectStudentsByDepartment = createSelector(
  [selectAllStudents],
  (students) => {
    return students.reduce((acc, student) => {
      if (!acc[student.department]) {
        acc[student.department] = [];
      }
      acc[student.department].push(student);
      return acc;
    }, {});
  }
);