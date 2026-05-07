import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/SlotList.css";

function SlotList() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Get current date in YYYY-MM-DD format
  const getCurrentDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  useEffect(() => {
    axios.get("http://localhost:8080/slots")
      .then((response) => {
        console.log("Raw API Response:", response.data);

        // Ensure we are working with an array (handle Spring Pageable if needed)
        const data = response.data.content || response.data;

        if (Array.isArray(data)) {
          const extractedSlots = [];

          data.forEach(item => {
            // Logic A: The item is a Turf/Court that has bookings
            if (item.bookings && Array.isArray(item.bookings)) {
              item.bookings.forEach(b => {
                if (b.slot) {
                  extractedSlots.push({
                    slotId: b.slot.slotId,
                    slotDate: b.slot.slotDate || b.bookingDate, // Fallback to booking date
                    startTime: b.slot.startTime,
                    endTime: b.slot.endTime,
                    status: b.slot.status || "AVAILABLE"
                  });
                }
              });
            } 
            // Logic B: The item is already a slot
            else if (item.slotId || item.startTime) {
              extractedSlots.push(item);
            }
          });

          // Remove duplicates based on slotId
          const uniqueSlots = Array.from(new Map(extractedSlots.map(s => [s.slotId, s])).values());
          setSlots(uniqueSlots);
        } else {
          console.error("Data is not an array even after check:", data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  const handleBooking = (slot) => {
    navigate("/booking", {
      state: {
        slotId: slot.slotId,
        bookingDate: slot.slotDate,
        startTime: slot.startTime,
        endTime: slot.endTime,
      },
    });
  };

  if (loading) return <div className="loading-state">Gathering slots...</div>;

  return (
    <div className="slot-container">
      <h2>📅 Available Slots</h2>
      <div className="table-wrapper">
        <table className="slot-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Timing</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {slots.length > 0 ? (
              slots.map((slot) => (
                <tr key={slot.slotId}>
                  <td>{slot.slotId}</td>
                  <td>{slot.slotDate}</td>
                  <td>{`${slot.startTime} - ${slot.endTime}`}</td>
                  <td>
                    <span className={`status ${(slot.status || "").toLowerCase()}`}>
                      {slot.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="book-btn"
                      disabled={slot.status?.toUpperCase() !== "AVAILABLE"}
                      onClick={() => handleBooking(slot)}
                    >
                      Book
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>No slots found in the response.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SlotList;