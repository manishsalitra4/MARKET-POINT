function Rfq({ onRemove, value, onChange }) {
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
          <label>Bid Deadline:</label>
          <input
            type="datetime-local"
            name="Deadline"
            value={rfq.Deadline}
            onChange={(e) => handleChange(index, e)}
            className="input"
          />
          <button type="button" onClick={() => removeRfq(index)}>
            Remove RFQ
          </button>
        </div>
      ))}

    </>
  );
}   

export default Rfq; 
