export const loggerMiddleware = store => next => action => {
  console.group('Redux Action:', action.type);
  console.log('Previous State:', store.getState());
  console.log('Action Payload:', action.payload);
  
  const result = next(action);
  
  console.log('Next State:', store.getState());
  console.groupEnd();
  
  return result;
};

export const statisticsMiddleware = store => next => action => {
  const result = next(action);
  
  // Update statistics when student data changes
  if (action.type.startsWith('students/')) {
    const students = store.getState().students.students;
    store.dispatch({ type: 'statistics/updateStatistics', payload: students });
  }
  
  return result;
};