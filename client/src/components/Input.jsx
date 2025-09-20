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
  console.log(question)
  return (
    
    <div className="input-container">
      {questiontype === "Yes/No" && (
        <>
          <label>Yes</label>
          <select
            value={question.options?.find(o => o.key === "Yes")?.value || "Yes"}
            onChange={(e) =>
              onChangeOptions("Yes", e.target.value, sectionIndex, questionIndex)
            }
            className="input"
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          <label>No</label>
          <select
            value={question.options?.find(o => o.key === "No")?.value || "No"}
            onChange={(e) =>
              onChangeOptions("No", e.target.value, sectionIndex, questionIndex)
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
            onChangeOptions("key", e.target.value, sectionIndex, questionIndex)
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
                  onChangeOptions("key", e.target.value, sectionIndex, questionIndex, index)
                }
                className="input"
              />

              <select
                value={option.value || "Yes"}
                onChange={(e) =>
                  onChangeOptions("value", e.target.value, sectionIndex, questionIndex, index)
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
