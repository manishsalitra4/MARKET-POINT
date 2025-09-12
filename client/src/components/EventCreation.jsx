import React, { useState } from "react";
import "../styles/EventCreation.css";
import Questionnaire from "./Questionnaire";
import Rfq from "./Rfq";
import Auction from "./Auction";

export default function EventCreation() {
  const [formData, setFormData] = useState({
    eventName: "",
    description: "",
    eventType: [],
  });

  const eventComponents = {
    Questionnaire: Questionnaire ,
    RFQ: Rfq ,
    Auction: Auction ,
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;

    setFormData((prevData) => {
      let updated = [...prevData.eventType];

      if (checked) {
        if (name === "Auction") {
          updated = updated.filter((t) => t !== "RFQ");
        }
        if (name === "RFQ") {
          updated = updated.filter((t) => t !== "Auction");
        }
        if (!updated.includes(name)) {
          updated.push(name);
        }
      } else {
        updated = updated.filter((t) => t !== name);
      }

      return { ...prevData, eventType: updated };
    });
  };

  const handleRemove = (type) => {
    setFormData((prev) => ({
      ...prev,
      eventType: prev.eventType.filter((t) => t !== type)
    }));
  };

  return (
    <div className="container">
      <nav>
        <ul style={{ display: "flex", gap: "16px", listStyle: "none" }}>
          <li><a href="#settings">Event Settings</a></li>
          <li><a href="#rfq-auction-questionnaire">RFQ/Auction/Questionnaire</a></li>
          <li><a href="#participants">Invite Participants</a></li>
          <li><a href="#review">Review and Submit</a></li>
        </ul>
      </nav>

      <div className="step-content">
        <h3>Step 1: Basic Info</h3>
        <input
          type="text"
          name="eventName"
          value={formData.eventName}
          onChange={handleChange}
          placeholder="Event Name"
          className="input"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Event Description"
          className="input"
        />

      
        <label>
          <input
            type="checkbox"
            name="Questionnaire"
            onChange={handleCheckboxChange}
            checked={formData.eventType.includes("Questionnaire")}
          />
          Questionnaire
        </label>
        <label>
          <input
            type="checkbox"
            name="RFQ"
            onChange={handleCheckboxChange}
            checked={formData.eventType.includes("RFQ")}
          />
          RFQ
        </label>
        <label>
          <input
            type="checkbox"
            name="Auction"
            onChange={handleCheckboxChange}
            checked={formData.eventType.includes("Auction")}
          />
          Auction
        </label>
      </div>

      <div className="rfq-auction-questionnaire-content">
        {formData.eventType.map((type) => {
          const Component = eventComponents[type];
          return Component ? (<Component  onRemove={() => handleRemove(type)} />) : null;
        })}
      </div>
    </div>
  );
}
