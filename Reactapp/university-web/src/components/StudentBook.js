import React from 'react';
// import './StudentCard.css'; // Import CSS for styling

// Props is an object containing all attributes passed to this t
function StudentBook(props) {
    return (
        <div 
            className="student-card"
            style={{
                border: '1px solid #ccc',
                padding: '10px',
                margin: '10px'
            }}
        >
            <h3>Name: {props.name}</h3>
            <p>Price: ${Number(props.price || 0).toFixed(2)}</p>
            <p>Pages: {props.pages}</p>

            <button onClick={() => alert("Viewing " + props.name)}>
                View Details
            </button>
        </div>
    );
    }
    export default StudentBook; // Allow other files to import this