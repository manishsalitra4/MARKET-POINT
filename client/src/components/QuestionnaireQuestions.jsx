import React, { useState } from "react";
import Input from "./Input";

const newQuestion = () => ({
  name: "",
  description: "",
  type: "text",
  options: [{ key: "", value: "" }],
});

function QuestionnaireQuestions({ questionnaireName }) {
  const [questionData, setQuestionData] = useState([
    {
      title: "",
      questions: [newQuestion()],
    },
  ]);

  const [started, setStarted] = useState(false);


  const handleChange = (e, sectionIndex, questionIndex) => {
    const { name, value } = e.target;
    const updated = questionData.map((section, currentSectionIndex) =>
      currentSectionIndex === sectionIndex
        ? {
            ...section,
            questions: section.questions.map((question, currentQuestionIndex) =>
              currentQuestionIndex === questionIndex
                ? { ...question, [name]: value }
                : question
            ),
          }
        : section
    );
    setQuestionData(updated);
  };
  
  const addOption = (sectionIndex,questionIndex) => {
    const updated = questionData.map((section, currentSectionIndex) =>
      currentSectionIndex === sectionIndex
        ? {
            ...section,
            questions: section.questions.map((question, currentQuestionIndex) =>
              currentQuestionIndex === questionIndex
                ? {
                    ...question,
                    options: [...question.options, { key: "", value: "" }],
                  }
                : question
            ),
          }
        : section
    );
    setQuestionData(updated);
  };

  const onChangeOptions = (sectionIndex, questionIndex, optionIndex, field, value) => {
    const updated = questionData.map((section, currentSectionIndex) =>
      currentSectionIndex === sectionIndex
        ? {
            ...section,
            questions: section.questions.map((question, currentQuestionIndex) => {
              if (currentQuestionIndex !== questionIndex) return question;

              const options = [...question.options];
              while (options.length <= optionIndex) {
                options.push({ key: "", value: "" });
              }
              options[optionIndex] = { ...options[optionIndex], [field]: value };
              return { ...question, options };
            }),
          }
        : section
    );
    setQuestionData(updated);
  };

 
  const addQuestion = (sectionIndex) => {
    const updated = questionData.map((section, currentSectionIndex) =>
      currentSectionIndex === sectionIndex
        ? { ...section, questions: [...section.questions, newQuestion()] }
        : section
    );
    setQuestionData(updated);
  };

  const removeQuestion = (sectionIndex, questionIndex) => {
    const updated = questionData.map((section, currentSectionIndex) =>
      currentSectionIndex === sectionIndex
        ? {
            ...section,
            questions: section.questions.filter((_, index) => index !== questionIndex),
          }
        : section
    );
    setQuestionData(updated);
  };


  const addSection = () => {
    setQuestionData([
      ...questionData,
      {
        title: "",
        questions: [newQuestion()],
      },
    ]);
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
                    const updated = questionData.map((currentSection, index) =>
                      index === sIndex
                        ? { ...currentSection, title: e.target.value }
                        : currentSection
                    );
                    setQuestionData(updated);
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
        </div>
      )}
    </div>
  );
}

export default QuestionnaireQuestions;
