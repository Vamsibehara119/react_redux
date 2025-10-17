import { createSlice } from '@reduxjs/toolkit';

const statisticsSlice = createSlice({
  name: 'statistics',
  initialState: {
    overallStats: {
      totalStudents: 0,
      averageAge: 0,
      averageGPA: 0,
      gradeDistribution: {},
      departmentDistribution: {}
    },
    loading: false
  },
  reducers: {
    updateStatistics: (state, action) => {
      const students = action.payload;
      
      state.overallStats.totalStudents = students.length;
      state.overallStats.averageAge = students.reduce((sum, student) => sum + student.age, 0) / students.length || 0;
      state.overallStats.averageGPA = students.reduce((sum, student) => sum + student.gpa, 0) / students.length || 0;
      
      // Grade distribution
      state.overallStats.gradeDistribution = students.reduce((acc, student) => {
        acc[student.grade] = (acc[student.grade] || 0) + 1;
        return acc;
      }, {});
      
      // Department distribution
      state.overallStats.departmentDistribution = students.reduce((acc, student) => {
        acc[student.department] = (acc[student.department] || 0) + 1;
        return acc;
      }, {});
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

export const { updateStatistics, setLoading } = statisticsSlice.actions;

export default statisticsSlice.reducer;