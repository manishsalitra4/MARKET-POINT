import React from "react";

export default function Lots() {
  const [showForm, setShowForm] = React.useState(false);
  const [lots, setLots] = React.useState([]);
  const [formData, setFormData] = React.useState({
    lotName: "",
    quantity: "",
    price: "",
    qualification: "",
    pricer: "",
  });

  function createLot() {
    setShowForm(true);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleCancel() {
    setShowForm(false);
    setFormData({
      lotName: "",
      quantity: "",
      price: "",
      qualification: "",
      pricer: "",
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLots((prev) => [...prev, formData]);
    handleCancel();
  }

  return (
    <>
      <div>
        <h3>Lots Information</h3>
        <p>You can create event Lots</p>
        <button type="button" className="add-btn" onClick={createLot}>
          Add Lot
        </button>
      </div>
      {showForm && (
        <div className="eventLot">
          <form className="lot-form" onSubmit={handleSubmit}>
            <h4>Create New Lot</h4>
            <div>
              <label htmlFor="lotName">Lot Name:</label>
              <input
                type="text"
                id="lotName"
                name="lotName"
                required
                value={formData.lotName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="quantity">Quantity:</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                required
                min="1"
                value={formData.quantity}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="price">Price:</label>
              <input
                type="number"
                id="price"
                name="price"
                required
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="qualification">Qualification:</label>
              <input
                type="text"
                id="qualification"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="pricer">P. Pricer:</label>
              <input
                type="text"
                id="pricer"
                name="pricer"
                value={formData.pricer}
                onChange={handleChange}
              />
            </div>
            <div className="modal-actions">
              <button type="submit" className="save-btn">
                Save
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      <div className="lotData">
        {lots.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Lot Name</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Qualification</th>
                <th>P. Pricer</th>
              </tr>
            </thead>
            <tbody>
              {lots.map((lot, idx) => (
                <tr key={idx}>
                  <td>{lot.lotName}</td>
                  <td>{lot.quantity}</td>
                  <td>${lot.price}</td>
                  <td>{lot.qualification}</td>
                  <td>{lot.pricer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
