import React,{use, useState} from "react";
import { useDispatch } from "react-redux";
import { addStudent } from "../redux/slices/studentSlice";

const AddStudent = () => {
     const [formData, setFormData] = useState({
        name: '',
        age : '',
        grade : '',
        email : ''
     });
     const dispatch = useDispatch();
     //use the handleChange function to update the formData state when the input fields change
     const handleChange = (e) =>{
        const {name, value} = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));

     };
     const handleSubmit = (e) =>{
        e.preventDefault();
        if(formData.name && formData.age && formData.grade && formData.email){
            dispatch(addStudent({
                name: formData.name,
                age: parseInt(formData.age),
                grade: formData.grade,
                email: formData.email
            }));
            setFormData({
                name: '',
                age : '',
                grade : '',
                email : ''
            });
        }    
      };
      return (
        <div className="add-student">
            <h2>Add Student</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>  
                <input
                    type="text"
                    name = "name"
                    placeholder= "Name"
                    value = {formData.name}
                    onChange = {handleChange}
                    required
                />
                 <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="grade"
          placeholder="Grade"
          value={formData.grade}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <button type ="submit"  style={{ backgroundColor: '#4CAF50', color: 'white', padding: '10px', border: 'none', cursor: 'pointer' }}>
        Add Student
        </button>
        </form>
        </div>
      );
    };
    export default AddStudent;