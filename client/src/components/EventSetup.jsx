import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/EventCreation.css";
import Questionnaire from "./Questionnaire";
import Rfq from "./Rfq";
import Auction from "./Auction";

const createDefaultConfiguration = () => ({
  Questionnaire: [{ name: "", Deadline: "" }],
  RFQ: [{ name: "", Deadline: "" }],
  Auction: [{
    Deadline: "",
    EventDirection: "Forward",
    EventType: "",
    EventDurationValue: "1",
    EventDurationUnit: "minutes",
    MinBidChanges: "",
    MaxBidChanges: "",
  }],
});

export default function EventSetup({ onCreateTab, onNextTab, onEventCreated }) {
  const [formData, setFormData] = useState({
    eventName: "",
    description: "",
    eventType: [],
  });
  const [configuration, setConfiguration] = useState(createDefaultConfiguration);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [isUnauthorized, setIsUnauthorized] = useState(false);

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

    if (checked) {
      setConfiguration((current) => {
        if (current[name]?.length) return current;
        return {
          ...current,
          [name]: createDefaultConfiguration()[name],
        };
      });
    }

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

  const handleCreateEvent = async () => {
    if (!formData.eventName.trim()) {
      setSaveError("Enter an event name before continuing.");
      return;
    }

    setIsSaving(true);
    setSaveError("");
    setIsUnauthorized(false);

    const selectedConfiguration = Object.fromEntries(
      formData.eventType.map((type) => [type, configuration[type]])
    );

    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: {
            name: formData.eventName.trim(),
            description: formData.description,
            event_types: formData.eventType,
            configuration: selectedConfiguration,
          },
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (response.status === 401) {
        setIsUnauthorized(true);
        throw new Error("Please sign in to create an event.");
      }

      if (!response.ok) {
        throw new Error(result.errors?.join(", ") || "Could not create event.");
      }

      onEventCreated?.(result.id);
      onNextTab?.();
    } catch (error) {
      setSaveError(error.message || "Could not create event.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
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
          return Component ? (
            <Component
              key={type}
              value={configuration[type]}
              onChange={(value) =>
                setConfiguration((current) => ({ ...current, [type]: value }))
              }
              onRemove={() => handleRemove(type)}
              onCreateTab={onCreateTab}
            />
          ) : null;
        })}
      </div>

      <div className="event-setup-actions">
        <button type="button" onClick={handleCreateEvent} disabled={isSaving}>
          {isSaving ? "Creating Event..." : "Create Event & Continue"}
        </button>
        {saveError && (
          <p role="alert">
            {saveError} {isUnauthorized && <Link to="/signin">Sign in now</Link>}
          </p>
        )}
      </div>
    </>
  );
}
