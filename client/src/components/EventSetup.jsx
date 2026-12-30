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
  const [fieldErrors, setFieldErrors] = useState({});
  const [isUnauthorized, setIsUnauthorized] = useState(false);

  const eventComponents = {
    Questionnaire: Questionnaire ,
    RFQ: Rfq ,
    Auction: Auction ,
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setFieldErrors({});
    setSaveError("");
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFieldErrors({});
    setSaveError("");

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
    setFieldErrors({});
    setSaveError("");
    setFormData((prev) => ({
      ...prev,
      eventType: prev.eventType.filter((t) => t !== type)
    }));
  };

  const handleCreateEvent = async () => {
    if (!formData.eventName.trim()) {
      setFieldErrors({ name: "Enter an event name before continuing." });
      setSaveError("Enter an event name before continuing.");
      return;
    }

    setIsSaving(true);
    setSaveError("");
    setFieldErrors({});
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
        const nextFieldErrors = {};
        const messages = [];
        (Array.isArray(result.errors) ? result.errors : []).forEach((error) => {
          if (typeof error === "string") {
            messages.push(error);
          } else if (error?.field && error?.message) {
            nextFieldErrors[error.field] = error.message;
          }
        });
        setFieldErrors(nextFieldErrors);
        throw new Error(
          messages.join(", ") ||
            (Object.keys(nextFieldErrors).length
              ? "Review the highlighted fields and try again."
              : "Could not create event.")
        );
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
        <label htmlFor="event-name">Event name:</label>
        <input
          id="event-name"
          type="text"
          name="eventName"
          value={formData.eventName}
          onChange={handleChange}
          placeholder="Event Name"
          className="input"
          required
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "event-name-error" : undefined}
        />
        {fieldErrors.name && (
          <p id="event-name-error" role="alert">{fieldErrors.name}</p>
        )}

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
            aria-describedby={fieldErrors.event_types ? "event-types-error" : undefined}
          />
          Questionnaire
        </label>
        <label>
          <input
            type="checkbox"
            name="RFQ"
            onChange={handleCheckboxChange}
            checked={formData.eventType.includes("RFQ")}
            aria-describedby={fieldErrors.event_types ? "event-types-error" : undefined}
          />
          RFQ
        </label>
        <label>
          <input
            type="checkbox"
            name="Auction"
            onChange={handleCheckboxChange}
            checked={formData.eventType.includes("Auction")}
            aria-describedby={fieldErrors.event_types ? "event-types-error" : undefined}
          />
          Auction
        </label>
        {fieldErrors.event_types && (
          <p id="event-types-error" role="alert">{fieldErrors.event_types}</p>
        )}
      </div>

      <div className="rfq-auction-questionnaire-content">
        {formData.eventType.map((type) => {
          const Component = eventComponents[type];
          return Component ? (
            <Component
              key={type}
              value={configuration[type]}
              fieldErrors={fieldErrors}
              onChange={(value) => {
                setFieldErrors({});
                setSaveError("");
                setConfiguration((current) => ({ ...current, [type]: value }))
              }}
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
