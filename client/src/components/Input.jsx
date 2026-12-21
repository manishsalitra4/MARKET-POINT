import React from "react";

export default function Input({
  questiontype,
  questionData,
  sectionIndex,
  questionIndex,
  onChangeOptions,
  addOption
}) {
  const question = questionData[sectionIndex].questions[questionIndex];
  const updateOption = (optionIndex, field, value) =>
    onChangeOptions(sectionIndex, questionIndex, optionIndex, field, value);

  return (
    
    <div className="input-container">
      {questiontype === "Yes/No" && (
        <>
          <label>Yes</label>
          <select
            value={question.options?.[0]?.value || "Yes"}
            onChange={(e) =>
              updateOption(0, "value", e.target.value)
            }
            className="input"
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          <label>No</label>
          <select
            value={question.options?.[1]?.value || "No"}
            onChange={(e) =>
              updateOption(1, "value", e.target.value)
            }
            className="input"
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </>
      )}

      {questiontype === "text" && (
        <input
          type="text"
          value={question.options?.[0]?.key || ""}
          onChange={(e) =>
            updateOption(0, "key", e.target.value)
          }
          className="input"
        />
      )}

      {(questiontype === "multiple choice" || questiontype === "pick one from list") && (
        <>
          {question.options?.map((option, index) => (
            <div key={index} className="option-row">
              <input
                type="text"
                value={option.key || ""}
                onChange={(e) =>
                  updateOption(index, "key", e.target.value)
                }
                className="input"
              />

              <select
                value={option.value || "Yes"}
                onChange={(e) =>
                  updateOption(index, "value", e.target.value)
                }
                className="input"
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
                
            </div>
          ))}
          <button
            type="button"
            onClick={() => addOption(sectionIndex, questionIndex)}
            className="add-btn"
          >
            + Add Option
          </button>
        </>
        
      )}
    </div>
  );
}
