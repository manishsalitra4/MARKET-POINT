import React, { useState } from "react";

function Questionnaire({ onRemove, onCreateTab, value, onChange }) {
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
              type="text"
              name="name"
              value={q.name}
              onChange={(e) => handleChange(index, e)}
              onBlur={(e) => {
                const name = e.currentTarget.value.trim();
                if (name) handleCreateQuestionnaireTab(name);
              }}
              className="input"
            />
          </label>

          <label>
            Deadline:
            <input
              type="datetime-local"
              name="Deadline"
              value={q.Deadline}
              onChange={(e) => handleChange(index, e)}
              className="input"
            />
          </label>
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
