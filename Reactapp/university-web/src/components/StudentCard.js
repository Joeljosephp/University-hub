import React from 'react';
// import './StudentCard.css'; // Import CSS for styling

// Props is an object containing all attributes passed to this t
function StudentCard(props) {
    return (
        <div 
            
            className="bg-white shadow-lg rounded-xl p-6 max-w-sm mx-auto my-4 border hover: border-blue-500 transition"
            style={{
                border: '1px solid #ccc',
                padding: '10px',
                margin: '10px'
            }}
        >
            <h2>{props.name}</h2>
            <p>ID: {props.studentId}</p>
            <p>Major: {props.major}</p>

            <button onClick={() => alert("Viewing " + props.name)}
            className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >   
                View Details
            </button>
        </div>
    );
}
export default StudentCard; // Allow other files to import this