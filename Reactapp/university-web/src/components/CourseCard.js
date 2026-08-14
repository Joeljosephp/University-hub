import React from 'react';
import './CourseCard.css'; // Import CSS for styling

// Props is an object containing all attributes passed to this t
function CourseCard(props) {
    return (
        <div 
            className="course-container"
            style={{
                border: '1px solid #ccc',
                padding: '10px',
                margin: '10px'
            }}
        >
            <h3>{props.title}</h3>
            <p>Code: {props.code}</p>
            <p>Credits: {props.credits}</p>

            {props.credits > 3 ? (
                <span style ={{color:'red'}}>
                    HEAVY WORKLOAD
                </span>
            ):null
        }

        
        </div>
    );
}
export default CourseCard;