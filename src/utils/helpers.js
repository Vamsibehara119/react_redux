export const validateStudent = (student) => {
  const errors = {};
  
  if (!student.name?.trim()) {
    errors.name = 'Name is required';
  }
  
  if (!student.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(student.email)) {
    errors.email = 'Email is invalid';
  }
  
  if (!student.age || student.age < 16 || student.age > 100) {
    errors.age = 'Age must be between 16 and 100';
  }
  
  if (!student.department?.trim()) {
    errors.department = 'Department is required';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const exportToCSV = (students) => {
  const headers = ['ID', 'Name', 'Age', 'Grade', 'Email', 'Department', 'Status', 'GPA'];
  const csvContent = [
    headers.join(','),
    ...students.map(student => [
      student.id,
      `"${student.name}"`,
      student.age,
      student.grade,
      student.email,
      student.department,
      student.status,
      student.gpa
    ].join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'students.csv';
  link.click();
  URL.revokeObjectURL(url);
};

export const generateStudentReport = (student) => {
  return {
    ...student,
    performance: student.gpa >= 3.5 ? 'Excellent' : student.gpa >= 3.0 ? 'Good' : 'Needs Improvement',
    year: new Date().getFullYear() - new Date(student.enrollmentDate).getFullYear() + 1
  };
};