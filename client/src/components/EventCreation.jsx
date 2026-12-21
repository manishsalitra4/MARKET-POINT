import React, { useRef, useState } from "react";
import "../styles/EventCreation.css";
import EventSetup from "./EventSetup";
import Lots from "./Lots";
import InviteParticipants from "./InviteParticipants";
import QuestionnaireQuestions from "./QuestionnaireQuestions";

export default function EventCreation() {
  const [tabs, setTabs] = useState([
    { id: "EventSetup", label: "Event Setup", Component: EventSetup },
    { id: "Lots", label: "Lots", Component: Lots },
    {
      id: "InviteParticipants",
      label: "Invite Participants",
      Component: InviteParticipants,
    },
  ]);
  const [activeTabId, setActiveTabId] = useState("EventSetup");
  const [eventId, setEventId] = useState(null);
  const nextCustomTabId = useRef(1);
  
  const createTab = (tabName) => {
    const label = tabName.trim();
    if (!label) {
      return "Enter a name for the new tab.";
    }

    if (tabs.some((tab) => tab.label.toLowerCase() === label.toLowerCase())) {
      return "A tab with that name already exists.";
    }

    const id = `custom-${nextCustomTabId.current++}`;
    setTabs((currentTabs) => {
      const lotsIndex = currentTabs.findIndex((tab) => tab.id === "Lots");
      const insertAt = lotsIndex === -1 ? currentTabs.length : lotsIndex;
      return [
        ...currentTabs.slice(0, insertAt),
        {
          id,
          label,
          Component: QuestionnaireQuestions,
          questionnaireName: label,
        },
        ...currentTabs.slice(insertAt),
      ];
    });
    return "";
  };

  const goToNextTab = () => {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTabId);
    const nextTab = tabs[currentIndex + 1];
    if (nextTab) setActiveTabId(nextTab.id);
  };

  return (
    <>
      <div className="container">
        <nav aria-label="Event creation tabs" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTabId === tab.id}
              onClick={() => setActiveTabId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="content">
        {tabs.map((tab) => {
          const TabComponent = tab.Component;
          const isActive = activeTabId === tab.id;

          return (
            <section
              key={tab.id}
              role="tabpanel"
              aria-label={tab.label}
              hidden={!isActive}
            >
              {TabComponent ? (
                <TabComponent
                  onCreateTab={createTab}
                  onNextTab={goToNextTab}
                  onEventCreated={setEventId}
                  eventId={eventId}
                  questionnaireName={tab.questionnaireName}
                />
              ) : (
                <h2>{tab.label}</h2>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
