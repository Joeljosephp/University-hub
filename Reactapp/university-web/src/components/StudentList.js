import React, { useState, useEffect } from 'react';
import './StudentList.css';

function StudentList() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log("Component Mounted! Fetching data...");

        // Simulate a slow network request
        const timer = setTimeout(() => {
            const data = [
                { id: 1, name: "Alice", major: "CS" },
                { id: 2, name: "Bob", major: "Math" },
                { id: 3, name: "Charlie", major: "Physics" }
            ];

            setStudents(data);
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="student-list-section">

            <h2>📋 Student Directory</h2>

            <p className="student-subtitle">
                Data loaded from a simulated API
            </p>

            {loading ? (
                <p className="loading">Loading students...</p>
            ) : (
                <ul className="student-list">
                    {students.map((student) => (
                        <li key={student.id} className="student-box">

                            <div className="student-avatar">
                                {student.name.charAt(0)}
                            </div>

                            <h3>){student.name}</h3>

                            <p className="major-badge">
                                {student.major}
                            </p>

                        </li>
                    ))}
                </ul>
            )}

        </div>
    );
}

export default StudentList;