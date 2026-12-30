import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Events() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isUnauthorized, setIsUnauthorized] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const loadEvents = async () => {
      try {
        const response = await fetch("/api/events", {
          signal: controller.signal,
        });
        if (response.status === 401) {
          setIsUnauthorized(true);
          return;
        }
        if (!response.ok) {
          throw new Error("Could not load events.");
        }

        const result = await response.json();
        setEvents(Array.isArray(result) ? result : []);
      } catch (error) {
        if (error.name !== "AbortError") {
          setLoadError(error.message || "Could not load events.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadEvents();
    return () => controller.abort();
  }, []);

  return (
    <main className="events-page">
      <h2>Events</h2>
      {isLoading && <p role="status">Loading events...</p>}
      {isUnauthorized && (
        <p role="alert">
          Please sign in to view events. <Link to="/signin">Sign in now</Link>.
        </p>
      )}
      {loadError && <p role="alert">{loadError}</p>}
      {!isLoading && !isUnauthorized && !loadError && events.length === 0 && (
        <p>No events have been created yet.</p>
      )}

      {!isUnauthorized && !loadError && events.length > 0 && (
        <ul className="event-list">
          {events.map((event) => {
            const configuration = event.configuration || {};
            const savedQuestionnaires =
              configuration.questionnaire_questions || {};
            const configuredQuestionnaires = Array.isArray(
              configuration.Questionnaire
            )
              ? configuration.Questionnaire.map(
                  (questionnaire) => questionnaire.name
                )
              : [];
            const questionnaireNames = [
              ...new Set([
                ...configuredQuestionnaires,
                ...Object.keys(savedQuestionnaires),
              ].filter(Boolean)),
            ];

            return (
              <li key={event.id} className="event-card">
                <article>
                  <h3>{event.name}</h3>
                  {event.description && <p>{event.description}</p>}
                  {event.event_types?.length > 0 && (
                    <p>
                      <strong>Types:</strong> {event.event_types.join(", ")}
                    </p>
                  )}
                  <p>
                    <strong>Questionnaires:</strong>{" "}
                    {questionnaireNames.length > 0
                      ? questionnaireNames.join(", ")
                      : "None"}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}

export default Events;
