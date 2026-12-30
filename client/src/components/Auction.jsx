function Auction({ onRemove, value, onChange, fieldErrors = {} }) {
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
          <label htmlFor={`auction-${index}-deadline`}>Auction Deadline:</label>
          <input
            id={`auction-${index}-deadline`}
            type="datetime-local"
            name="Deadline"
            value={auction.Deadline || ""}
            onChange={(e) => handleChange(index, e)}
            className="input"
            required
            aria-invalid={Boolean(fieldErrors[`configuration.Auction[${index}].Deadline`])}
            aria-describedby={fieldErrors[`configuration.Auction[${index}].Deadline`] ? `auction-${index}-deadline-error` : undefined}
          />
          {fieldErrors[`configuration.Auction[${index}].Deadline`] && (
            <p id={`auction-${index}-deadline-error`} role="alert">
              {fieldErrors[`configuration.Auction[${index}].Deadline`]}
            </p>
          )}

          <label htmlFor={`auction-${index}-direction`}>Event Direction:</label>
            <select
              id={`auction-${index}-direction`}
              name="EventDirection"
              value={auction.EventDirection || "Forward"}
              onChange={(e) => handleChange(index, e)}
              className="input"
              required
              aria-invalid={Boolean(fieldErrors[`configuration.Auction[${index}].EventDirection`])}
              aria-describedby={fieldErrors[`configuration.Auction[${index}].EventDirection`] ? `auction-${index}-direction-error` : undefined}
            >
              <option value="Forward">Forward</option>
              <option value="Reverse">Reverse</option>
            </select>
          {fieldErrors[`configuration.Auction[${index}].EventDirection`] && (
            <p id={`auction-${index}-direction-error`} role="alert">
              {fieldErrors[`configuration.Auction[${index}].EventDirection`]}
            </p>
          )}

          <label htmlFor={`auction-${index}-duration-value`}>Event Duration:</label>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                id={`auction-${index}-duration-value`}
                type="number"
                name="EventDurationValue"
                value={auction.EventDurationValue || "1"}
                onChange={(e) => handleChange(index, e)}
                className="input"
                min={1}
                max={60}
                required
                aria-invalid={Boolean(fieldErrors[`configuration.Auction[${index}].EventDurationValue`])}
                aria-describedby={fieldErrors[`configuration.Auction[${index}].EventDurationValue`] ? `auction-${index}-duration-value-error` : undefined}
              />
              {fieldErrors[`configuration.Auction[${index}].EventDurationValue`] && (
                <p id={`auction-${index}-duration-value-error`} role="alert">
                  {fieldErrors[`configuration.Auction[${index}].EventDurationValue`]}
                </p>
              )}

              <select
                id={`auction-${index}-duration-unit`}
                name="EventDurationUnit"
                value={auction.EventDurationUnit || "minutes"}
                onChange={(e) => handleChange(index, e)}
                className="input"
                required
                aria-invalid={Boolean(fieldErrors[`configuration.Auction[${index}].EventDurationUnit`])}
                aria-describedby={fieldErrors[`configuration.Auction[${index}].EventDurationUnit`] ? `auction-${index}-duration-unit-error` : undefined}
              >
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
                <option value="days">Days</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>
              {fieldErrors[`configuration.Auction[${index}].EventDurationUnit`] && (
                <p id={`auction-${index}-duration-unit-error`} role="alert">
                  {fieldErrors[`configuration.Auction[${index}].EventDurationUnit`]}
                </p>
              )}
            </div>


          <label htmlFor={`auction-${index}-min-bid-changes`}>Minimum Bid Changes:</label>
          <input
            type="number"
            name="MinBidChanges"
            id={`auction-${index}-min-bid-changes`}
            value={auction.MinBidChanges}
            onChange={(e) => handleChange(index, e)}
            className="input"
            min={1}
            max={100}
            aria-invalid={Boolean(fieldErrors[`configuration.Auction[${index}].MinBidChanges`])}
            aria-describedby={fieldErrors[`configuration.Auction[${index}].MinBidChanges`] ? `auction-${index}-min-bid-changes-error` : undefined}
          />
          {fieldErrors[`configuration.Auction[${index}].MinBidChanges`] && (
            <p id={`auction-${index}-min-bid-changes-error`} role="alert">
              {fieldErrors[`configuration.Auction[${index}].MinBidChanges`]}
            </p>
          )}

          <label htmlFor={`auction-${index}-max-bid-changes`}>Maximum Bid Changes:</label>
          <input
            type="number"
            name="MaxBidChanges"
            id={`auction-${index}-max-bid-changes`}
            value={auction.MaxBidChanges}
            onChange={(e) => handleChange(index, e)}
            className="input"
            max={100}
            min={auction.MinBidChanges || 1}
            aria-invalid={Boolean(fieldErrors[`configuration.Auction[${index}].MaxBidChanges`])}
            aria-describedby={fieldErrors[`configuration.Auction[${index}].MaxBidChanges`] ? `auction-${index}-max-bid-changes-error` : undefined}
          />
          {fieldErrors[`configuration.Auction[${index}].MaxBidChanges`] && (
            <p id={`auction-${index}-max-bid-changes-error`} role="alert">
              {fieldErrors[`configuration.Auction[${index}].MaxBidChanges`]}
            </p>
          )}

          <button type="button" onClick={() => removeAuction(index)}>
            Remove Auction
          </button>
        </div>
      ))}
    </>
  );
}

export default Auction;
