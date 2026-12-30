function Rfq({ onRemove, value, onChange, fieldErrors = {} }) {
  const rfqs = value;

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updated = rfqs.map((rfq, currentIndex) =>
      currentIndex === index ? { ...rfq, [name]: value } : rfq
    );
    onChange(updated);
  };

  const removeRfq = (index) => {
    const updated = rfqs.filter((_, i) => i !== index);
    onChange(updated);
    if (updated.length === 0) onRemove();
  };


  return (
    <>
      {rfqs.map((rfq,index) => (
        <div key={index} className="rfq">
          <h3>RFQ</h3>
          <label htmlFor={`rfq-${index}-deadline`}>Bid Deadline:</label>
          <input
            id={`rfq-${index}-deadline`}
            type="datetime-local"
            name="Deadline"
            value={rfq.Deadline}
            onChange={(e) => handleChange(index, e)}
            className="input"
            required
            aria-invalid={Boolean(fieldErrors[`configuration.RFQ[${index}].Deadline`])}
            aria-describedby={fieldErrors[`configuration.RFQ[${index}].Deadline`] ? `rfq-${index}-deadline-error` : undefined}
          />
          {fieldErrors[`configuration.RFQ[${index}].Deadline`] && (
            <p id={`rfq-${index}-deadline-error`} role="alert">
              {fieldErrors[`configuration.RFQ[${index}].Deadline`]}
            </p>
          )}
          <button type="button" onClick={() => removeRfq(index)}>
            Remove RFQ
          </button>
        </div>
      ))}

    </>
  );
}   

export default Rfq; 
