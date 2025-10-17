import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";

export const fetchStudents = createAsyncThunk(
    'students/fetchStudents',
    async (_,{rejectWithValue}) => {
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            // Static data - in real app this would be from API
      const staticStudents = [
        { 
          id: 1, 
          name: 'John Doe', 
          age: 20, 
          grade: 'A', 
          email: 'john@example.com',
          department: 'Computer Science',
          status: 'Active',
          enrollmentDate: '2023-09-01',
          gpa: 3.8,
          courses: ['Math', 'Programming', 'Physics']
        },
        { 
          id: 2, 
          name: 'Jane Smith', 
          age: 22, 
          grade: 'B', 
          email: 'jane@example.com',
          department: 'Mathematics',
          status: 'Active',
          enrollmentDate: '2023-08-15',
          gpa: 3.2,
          courses: ['Calculus', 'Statistics', 'Algebra']
        },
        { 
          id: 3, 
          name: 'Mike Johnson', 
          age: 21, 
          grade: 'A', 
          email: 'mike@example.com',
          department: 'Physics',
          status: 'Active', 
          enrollmentDate: '2023-09-10',
          gpa: 3.9,
          courses: ['Mechanics', 'Quantum Physics', 'Thermodynamics']
        }
      ];
      
      return staticStudents;
        } catch (error) {
            return rejectWithValue('Failed to fetch students');
        }
    }
);


const initialState = {
  students: [],
  selectedStudent: null,
  loading: false,
  error: null,
  filters: {
    grade: '',
    department: '',
    status: 'Active',
    searchTerm: ''
  },
  sortBy:"name",
  sortOrder:"asc",
};

const studentSlice = createSlice({
    name:'students',
    initialState,
    reducers: {
    addStudent:(state,action) =>{
           const newStudent = {
                id: state.students.length > 0 ? Math.max(...state.students.map(s => s.id)) + 1 : 1,
                enrollmentDate: new Date().toISOString().split('T')[0],
                gpa: 0.0,
                courses: [],
                ...action.payload
            };
            state.students.push(newStudent);
        },
    updateStudent:(state,action) =>{
            const { id, ...updates} = action.payload;
            const existingStudent = state.students.find(student => student.id === id);
            if (existingStudent) {
                Object.assign(existingStudent, updates);
            }
        },
    deleteStudent:(state,action) =>{
            state.students = state.students.filter(student => student.id !== action.payload);
        },

    bulkDeleteStudents: (state, action) => {
      state.students = state.students.filter(student => !action.payload.includes(student.id));
    },

    setSelectedStudent(action, state) {
        state.selectedStudent = action.payload;
    },

    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },

    setSort: (state, action) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
    },
    
    importStudents: (state, action) => {
      const newStudents = action.payload.map((student, index) => ({
        ...student,
        id: state.students.length > 0 ? Math.max(...state.students.map(s => s.id)) + index + 1 : index + 1
      }));
      state.students.push(...newStudents);
    },

    clearError: (state) => {
      state.error = null;
    }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchStudents.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchStudents.fulfilled, (state,action) => {
            state.loading = false;
            state.students = action.payload;
        })
        .addCase(fetchStudents.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        });
    }
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
  bulkDeleteStudents,
  setSelectedStudent,
  setFilters,
  setSort,
  importStudents,
  clearError
} = studentSlice.actions;

export default studentSlice.reducer;
