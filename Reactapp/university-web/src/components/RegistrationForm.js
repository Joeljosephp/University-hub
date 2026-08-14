import React, { useState } from 'react';
import axios from "axios";

function RegistrationForm() {

    // 1. State is an object, not just a string
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        profile_pic: null,
        role: "student"
    });
    const [message, setMessage] = useState("");

    // 2. The Universal Handler
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Update ONLY the field that changed, keep the rest
        setFormData(prevState => ({
            ...prevState, // Spread operator copies existing fields
            [name]: value
        }));
    };

    // Handle file input
    const handleFileChange = (e) => {
        const file = e.target.files?.[0] || null;
        setFormData(prevState => ({
            ...prevState,
            profile_pic: file
        }));
    };

    // POST REQUEST
    const handleSubmit = async (e) => {
        e.preventDefault(); // Stop page reload
        const data = new FormData();

        data.append("first_name", formData.first_name);
        data.append("last_name", formData.last_name);
        data.append("email", formData.email);
        data.append("role", formData.role);

        if (formData.profile_pic instanceof File) {
            data.append("profile_pic", formData.profile_pic, formData.profile_pic.name);
        }

        // console.log(formData);
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/api/students/",
                data,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );
            console.log(response.data);
            setMessage("Student Created! ID: " + response.data.id);
            
            // Clear form
            setFormData({
                first_name: "",
                last_name: "",
                email: "",
                profile_pic: null,
                role: "student"
            });
              } catch (error) {
    console.log("ERROR:", error.response?.data);
    setMessage("Failed to save data.");
  }
};

return (
  <div>
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: '300px' }}>
      <input
        name="first_name"
        placeholder="First Name"
        value={formData.first_name}
        onChange={handleChange}
      />
      
      <input
        name="last_name"
        placeholder="Last Name"
        value={formData.last_name}
        onChange={handleChange}
      />
      
      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      {/* File Upload */}
      <input
        type="file"
        name="profile_pic"
        accept="image/*"
        onChange={handleFileChange}
      />
      
      <select name="role" value={formData.role} onChange={handleChange}>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>
      
      <button type="submit">Register</button>
    </form>
    
    {/* Output Message */}
    <p>{message}</p>
  </div>
);
};

export default RegistrationForm;