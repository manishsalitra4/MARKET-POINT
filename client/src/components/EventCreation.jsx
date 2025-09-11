import React, { useState } from "react";
import "../styles/EventCreation.css";
import Questionnaire from "./Questionnaire";
import Rfq from "./Rfq";
import Auction from "./Auction";
import Lots from "./Lots";

export default function EventCreation() {
  const [formData, setFormData] = useState({
    eventName: "",
    description: "",
    eventType: [],
  });

  const eventComponents = {
    Questionnaire: <Questionnaire />,
    RFQ: <Rfq />,
    Auction: <Auction />,
    Lots: <Lots />,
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

  return (
    <div className="container">
      <h2>Create Event</h2>

   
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

        {/* Checkboxes */}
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
        {formData.eventType.map((type) =>  eventComponents[type] || null)}
      </div>
      
      {/* {formData.eventType.includes("RFQ") && (
        <div className="rfq-content">
          <Rfq />
        </div>
      )}

      {formData.eventType.includes("Auction") && (
        <div className="auction-content">
          <Auction />
        </div>
      )}

      {formData.eventType.includes("Questionnaire") && (
        <div className="questionnaire-content">
          <Questionnaire />
        </div>
      )} */}
    </div>
  );
}
