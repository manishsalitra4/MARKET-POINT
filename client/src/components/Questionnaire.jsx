import React, { useState } from "react";

function Questionnaire({ onRemove, onCreateTab, value, onChange, fieldErrors = {} }) {
  const questionnaires = value;
  const [tabError, setTabError] = useState("");
  const [createdTabNames, setCreatedTabNames] = useState([]);

  const handleCreateQuestionnaireTab = (name) => {
    const normalizedName = name.trim().toLowerCase();
    if (!normalizedName || createdTabNames.includes(normalizedName)) return;

    const error = onCreateTab(name);
    setTabError(error);
    if (!error) {
      setCreatedTabNames((current) => [...current, normalizedName]);
    }
  };

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updated = [...questionnaires];
    updated[index] = { ...updated[index], [name]: value };
    onChange(updated);
  };


  const addQuestionnaire = () => {
    onChange([...questionnaires, { name: "", Deadline: "" }]);
  };


  const removeQuestionnaire = (index) => {
    const updated = questionnaires.filter((_, i) => i !== index);
    onChange(updated);

    if (updated.length === 0) {
      onRemove();
    }
};


  return (
    <>
      {questionnaires.map((q, index) => (
        <div key={index} className="questionnaire">
          <h3>Questionnaire {index + 1}</h3>

          <label>
            Enter Name of Questionnaire:
            <input
              id={`questionnaire-${index}-name`}
              type="text"
              name="name"
              value={q.name}
              onChange={(e) => handleChange(index, e)}
              onBlur={(e) => {
                const name = e.currentTarget.value.trim();
                if (name) handleCreateQuestionnaireTab(name);
              }}
              className="input"
              required
              aria-invalid={Boolean(fieldErrors["configuration.Questionnaire[" + index + "].name"])}
              aria-describedby={fieldErrors["configuration.Questionnaire[" + index + "].name"] ? `questionnaire-${index}-name-error` : undefined}
            />
          </label>
          {fieldErrors["configuration.Questionnaire[" + index + "].name"] && (
            <p id={`questionnaire-${index}-name-error`} role="alert">
              {fieldErrors["configuration.Questionnaire[" + index + "].name"]}
            </p>
          )}

          <label>
            Deadline:
            <input
              id={`questionnaire-${index}-deadline`}
              type="datetime-local"
              name="Deadline"
              value={q.Deadline}
              onChange={(e) => handleChange(index, e)}
              className="input"
              required
              aria-invalid={Boolean(fieldErrors["configuration.Questionnaire[" + index + "].Deadline"])}
              aria-describedby={fieldErrors["configuration.Questionnaire[" + index + "].Deadline"] ? `questionnaire-${index}-deadline-error` : undefined}
            />
          </label>
          {fieldErrors["configuration.Questionnaire[" + index + "].Deadline"] && (
            <p id={`questionnaire-${index}-deadline-error`} role="alert">
              {fieldErrors["configuration.Questionnaire[" + index + "].Deadline"]}
            </p>
          )}
          <button type="button" onClick={() => removeQuestionnaire(index)}>
            Remove Questionnaire
          </button>
        </div>
      ))}
      {tabError && <p role="alert">{tabError}</p>}
      <button type="button" onClick={addQuestionnaire}>Add Questionnaire</button>
    </>
  );
}

export default Questionnaire;
