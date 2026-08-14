import React, { useState, useEffect } from 'react';
import './Clock.css'; // Importing the professional styles

function Clock() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="clock-wrapper">
            <div className="clock-container">
                <h2 className="clock-time">{time}</h2>
            <img  src ="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdzQ0bDJvNTBneWZja2h5cjA3dGhoaGNseWJ4a2V3NXJubGlvdGh5ZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/VXS7y6lz5ZEI0W7ZOB/giphy.gif" alt="Clock"></img>
            </div>
      
        </div>
    );
}

export default Clock;

