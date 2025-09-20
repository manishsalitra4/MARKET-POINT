import React, { useState } from "react";
import "../styles/EventCreation.css";
import EventSetup from "./EventSetup";
import Lots from "./Lots";
import InviteParticipants from "./InviteParticipants";

export default function EventCreation() {
  const componentMap = {
    EventSetup,
    Lots,
    InviteParticipants,
  };

  const [activeComponent, setActiveComponent] = useState("EventSetup");

  const Component = componentMap[activeComponent]; // pick component dynamically

  return (
    <>
      <div className="container">
        <nav>
          <button onClick={() => setActiveComponent("EventSetup")}>Event Setup</button>
          <button onClick={() => setActiveComponent("Lots")}>Lots</button>
          <button onClick={() => setActiveComponent("InviteParticipants")}>Invite Participants</button>
        </nav>
      </div>

      <div className="content">
        {Component ? <Component /> : <p>No component selected</p>}
      </div>
    </>
  );
}
