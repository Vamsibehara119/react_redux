import React from 'react';
import { Provider } from 'react-redux';
import {store} from './redux/store';
import AddStudent from './components/AddStudent';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  return (
    <Provider store={store}>
       <div className="App" style={{ padding: '20px' }}>
        <h1>Student Data Management System</h1>
        <div style={{ display: 'flex', gap: '50px' }}>
          <AddStudent />
          <StudentList />
        </div>
       </div>
    </Provider>
  )
}
export default App;
