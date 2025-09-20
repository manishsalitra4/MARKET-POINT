import React, { useState } from "react"

function Events() {
  const [events, setEvents] = useState([]);

  return (
    <div>
      <h2>Events Page</h2>
      <ul>
        <li>Event 1: Market Analysis Webinar - July 15, 2024</li>
        <li>Event 2: Investment Strategies Workshop - August 10, 2024</li>
        <li>Event 3: Financial Planning Seminar - September 5, 2024</li>    
      </ul>
    </div>
  );
}

export default Events;
