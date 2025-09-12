import React,{useState} from "react";  

function Rfq({onRemove}) {
  const [rfqs, setRfqs] = useState([{ name: "", Deadline: "" }]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = [...rfqs];
    updated[index][name] = value;
    setRfqs(updated);
  };

  const removeRfq = (index) => {
    setRfqs(rfqs.filter((_, i) => i !== index));
    onRemove();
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
            onChange={(e) => handleChange(e)}
            className="input"
          />
          <button onClick={() => removeRfq(index)}>
            Remove RFQ
          </button>
        </div>
      ))}

    </>
  );
}   

export default Rfq; 