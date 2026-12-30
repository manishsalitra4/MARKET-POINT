import React, { useState } from "react";
import { Link } from "react-router-dom";
import Input from "./Input";

const newQuestion = () => ({
  name: "",
  description: "",
  type: "text",
  options: [{ key: "", value: "" }],
});

const updateSectionAt = (sections, sectionIndex, updateSection) =>
  sections.map((section, index) =>
    index === sectionIndex ? updateSection(section) : section
  );

const updateQuestionAt = (
  sections,
  sectionIndex,
  questionIndex,
  updateQuestion
) =>
  updateSectionAt(sections, sectionIndex, (section) => ({
    ...section,
    questions: section.questions.map((question, index) =>
      index === questionIndex ? updateQuestion(question) : question
    ),
  }));

function QuestionnaireQuestions({ questionnaireName, eventId }) {
  const [questionData, setQuestionData] = useState([
    {
      title: "",
      questions: [newQuestion()],
    },
  ]);

  const [started, setStarted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [isUnauthorized, setIsUnauthorized] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");

  const updateQuestionData = (updater) => {
    setQuestionData(updater);
    setSaveStatus("unsaved");
    setSaveError("");
  };


  const handleChange = (event, sectionIndex, questionIndex) => {
    const { name, value } = event.target;
    updateQuestionData((currentData) =>
      updateQuestionAt(currentData, sectionIndex, questionIndex, (question) => ({
        ...question,
        [name]: value,
      }))
    );
  };

  const addOption = (sectionIndex, questionIndex) => {
    updateQuestionData((currentData) =>
      updateQuestionAt(currentData, sectionIndex, questionIndex, (question) => ({
        ...question,
        options: [...question.options, { key: "", value: "" }],
      }))
    );
  };

  const onChangeOptions = (sectionIndex, questionIndex, optionIndex, field, value) => {
    updateQuestionData((currentData) =>
      updateQuestionAt(currentData, sectionIndex, questionIndex, (question) => {
        const options = [...question.options];
        while (options.length <= optionIndex) {
          options.push({ key: "", value: "" });
        }
        options[optionIndex] = { ...options[optionIndex], [field]: value };
        return { ...question, options };
      })
    );
  };

  const addQuestion = (sectionIndex) => {
    updateQuestionData((currentData) =>
      updateSectionAt(currentData, sectionIndex, (section) => ({
        ...section,
        questions: [...section.questions, newQuestion()],
      }))
    );
  };

  const removeQuestion = (sectionIndex, questionIndex) => {
    updateQuestionData((currentData) =>
      updateSectionAt(currentData, sectionIndex, (section) => ({
        ...section,
        questions: section.questions.filter((_, index) => index !== questionIndex),
      }))
    );
  };

  const addSection = () => {
    updateQuestionData((currentData) => [
      ...currentData,
      {
        title: "",
        questions: [newQuestion()],
      },
    ]);
  };

  const handleSave = async () => {
    if (!eventId) {
      setSaveError("Create the event before saving questionnaire questions.");
      return;
    }

    setIsSaving(true);
    setSaveError("");
    setIsUnauthorized(false);

    try {
      const response = await fetch(`/api/events/${eventId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: {
            configuration: {
              questionnaire_questions: {
                [questionnaireName]: questionData,
              },
            },
          },
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (response.status === 401) {
        setIsUnauthorized(true);
        throw new Error("Please sign in to save this questionnaire.");
      }

      if (!response.ok) {
        const errorMessage = Array.isArray(result.errors)
          ? result.errors
              .map((error) => (typeof error === "string" ? error : error?.message))
              .filter(Boolean)
              .join(", ")
          : "";
        throw new Error(errorMessage || "Could not save questionnaire.");
      }

      setSaveStatus("saved");
    } catch (error) {
      setSaveError(error.message || "Could not save questionnaire.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="questionnaire-questions">
      {!started ? (
        <>
          <h4>{questionnaireName || "New Questionnaire"}</h4>
          <p>
            Create a new questionnaire from scratch, or download a spreadsheet
            and add your questions.
          </p>
          <button type="button" onClick={() => setStarted(true)}>
            + New Questionnaire
          </button>
        </>
      ) : (
        <div>
          <h3>{questionnaireName}</h3>
          <div className="questions-section">
            <p>Questionnaire Description</p>
          </div>

          {questionData.map((section, sIndex) => (
            <div key={sIndex} className="section-container">
              <div className="section">
                <label>Section Title:</label>
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => {
                    const { value } = e.target;
                    updateQuestionData((currentData) =>
                      updateSectionAt(currentData, sIndex, (currentSection) => ({
                        ...currentSection,
                        title: value,
                      }))
                    );
                  }}
                  className="input"
                  placeholder={`Section ${sIndex + 1}`}
                />
              </div>

              <div className="questions-question">
                {section.questions.map((q, qIndex) => (
                  <div key={qIndex} className="question">
                    <label>Question</label>
                    <input
                      type="text"
                      name="name"
                      value={q.name}
                      placeholder={`Question ${qIndex + 1}`}
                      onChange={(e) =>
                        handleChange(e, sIndex, qIndex)
                      }
                      className="input"
                    />

                    <label>Question Description</label>
                    <input
                      type="text"
                      name="description"
                      value={q.description}
                      onChange={(e) =>
                        handleChange(e, sIndex, qIndex)
                      }
                      className="input"
                    />

                    <label>Question type</label>
                    <select
                      name="type"
                      value={q.type}
                      onChange={(e) =>
                        handleChange(e, sIndex, qIndex)
                      }
                      className="input"
                    >
                      <option value="Yes/No">Yes/No</option>
                      <option value="text">Text</option>
                      <option value="multiple choice">Multiple Choice</option>
                      <option value="pick one from list">
                        Pick One From List
                      </option>
                    </select>
                    <Input questiontype={q.type} questionData={questionData} sectionIndex={sIndex} questionIndex={qIndex} onChangeOptions={onChangeOptions} addOption= {addOption} />

                    <button
                      type="button"
                      onClick={() => removeQuestion(sIndex, qIndex)}
                    >
                      Remove Question
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => addQuestion(sIndex)}
              >
                + Add Question
              </button>
            </div>
          ))}

          <button type="button" onClick={addSection}>
            + Add Section
          </button>
          <div className="questionnaire-save-actions">
            <button type="button" onClick={handleSave} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save Questionnaire"}
            </button>
            {saveStatus === "saved" && <p role="status">Questionnaire saved.</p>}
            {saveError && (
              <p role="alert">
                {saveError} {isUnauthorized && <Link to="/signin">Sign in now</Link>}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionnaireQuestions;
