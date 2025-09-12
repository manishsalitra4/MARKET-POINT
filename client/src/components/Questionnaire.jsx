import React, { useState } from "react";

function Questionnaire({onRemove}) {
  const [questionnaires, setQuestionnaires] = useState([
    { name: "", Deadline: "" }
  ]);


  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updated = [...questionnaires];
    updated[index][name] = value;
    setQuestionnaires(updated);
  };


  const addQuestionnaire = () => {
    setQuestionnaires([...questionnaires, { name: "", Deadline: "" }]);
  };


  const removeQuestionnaire = (index) => {
    const updated = questionnaires.filter((_, i) => i !== index);
    setQuestionnaires(updated);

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
          <button onClick={() => removeQuestionnaire(index)}>Remove Questionnaire</button>
        </div>
      ))}
      {questionnaires.length > 0 && (
        <button onClick={addQuestionnaire}>Add Questionnaire</button>
      )}
    </>
  );
}

export default Questionnaire;