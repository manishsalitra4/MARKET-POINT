function Auction({ onRemove, value, onChange }) {
  const auctionData = value;

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updated = auctionData.map((auction, currentIndex) =>
      currentIndex === index ? { ...auction, [name]: value } : auction
    );
    onChange(updated);
  };

  const removeAuction = (index) => {
    const updated = auctionData.filter((_, i) => i !== index);
    onChange(updated);
    if (updated.length === 0) onRemove();
  };

  return (
    <>
      {auctionData.map((auction, index) => (
        <div key={index} className="auction">
          <h3>Auction</h3>
          <label>Auction Deadline:</label>
          <input
            type="datetime-local"
            name="Deadline"
            value={auction.Deadline || ""}
            onChange={(e) => handleChange(index, e)}
            className="input"
          />

          <label>Event Direction:</label>
            <select
              name="EventDirection"
              value={auction.EventDirection || "Forward"}
              onChange={(e) => handleChange(index, e)}
              className="input"
            >
              <option value="Forward">Forward</option>
              <option value="Reverse">Reverse</option>
            </select>

          <label>Event Duration:</label>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="number"
                name="EventDurationValue"
                value={auction.EventDurationValue || "1"}
                onChange={(e) => handleChange(index, e)}
                className="input"
                min={1}
                max={60}
              />

              <select
                name="EventDurationUnit"
                value={auction.EventDurationUnit || "minutes"}
                onChange={(e) => handleChange(index, e)}
                className="input"
              >
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
                <option value="days">Days</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>
            </div>


          <label>Minimum Bid Changes:</label>
          <input
            type="number"
            name="MinBidChanges"
            value={auction.MinBidChanges}
            onChange={(e) => handleChange(index, e)}
            className="input"
            min={1}
            max={100}
            
          />

          <label>Maximum Bid Changes:</label>
          <input
            type="number"
            name="MaxBidChanges"
            value={auction.MaxBidChanges}
            onChange={(e) => handleChange(index, e)}
            className="input"
            max={100}
            min={auction.MinBidChanges || 1}
          />

          <button type="button" onClick={() => removeAuction(index)}>
            Remove Auction
          </button>
        </div>
      ))}
    </>
  );
}

export default Auction;
