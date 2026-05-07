import React, { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/TimeSlotManager.css";

function TimeSlotManager() {

  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSlot, setNewSlot] = useState({
    slotDate: "",
    startTime: "",
    endTime: "",
    courtType: "HALF_COURT",
    status: "AVAILABLE"
  });


  // ================= FETCH SLOTS =================

  const fetchSlots = async () => {

    try {

      setLoading(true);
      
      const res = await api.get("/slots");
      
      console.log("✅ Slots fetched:", res.data);
      setSlots(res.data || []);

    } catch (err) {

      console.error("❌ Failed to load slots", err);
      alert(`Failed to load slots: ${err.response?.data?.message || err.message}`);

    } finally {

      setLoading(false);

    }

  };


  // ================= GENERATE SLOTS =================

  const generateSlots = async () => {

    if (!date) {

      alert("Select date first");
      return;

    }

    try {

      console.log("🔄 Generating slots for date:", date);
      
      const response = await api.post(`/slots/generate?date=${date}`);
      
      console.log("✅ Slots generated:", response.data);
      alert("Slots generated successfully");

      fetchSlots();

    } catch (err) {

      console.error("❌ Generate slots error:", err);
      alert(`Failed to generate slots: ${err.response?.data?.message || err.message}`);

    }

  };


  // ================= ADD SLOT =================

  const addSlot = async () => {

    if (!newSlot.slotDate || !newSlot.startTime || !newSlot.endTime) {
      alert("Please fill all fields");
      return;
    }

    try {

      await api.post("/slots", newSlot);

      alert("Slot added successfully");

      setNewSlot({
        slotDate: "",
        startTime: "",
        endTime: "",
        courtType: "HALF_COURT",
        status: "AVAILABLE"
      });

      setShowAddForm(false);
      fetchSlots();

    } catch (err) {

      console.error(err);
      alert("Failed to add slot");

    }

  };


  // ================= DELETE SLOT =================

  const deleteSlot = async (id) => {

    if (!window.confirm("Delete this slot?")) return;

    try {

      await api.delete(`/slots/${id}`);

      fetchSlots();

    } catch (err) {

      console.error(err);
      alert("Delete failed");

    }

  };


  useEffect(() => {

    fetchSlots();

  }, []);


  return (

    <div className="slot-container">

      <h2>⏰ Time Slot Manager</h2>


      {/* SLOT GENERATOR */}

      <div className="slot-generator">

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button
          className="generate-btn"
          onClick={generateSlots}
        >
          Generate Slots
        </button>

        <button
          className="add-slot-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "Cancel" : "Add Single Slot"}
        </button>

      </div>

      {/* ADD SLOT FORM */}

      {showAddForm && (

        <div className="add-slot-form">

          <h3>Add New Slot</h3>

          <div className="form-row">

            <input
              type="date"
              placeholder="Date"
              value={newSlot.slotDate}
              onChange={(e) => setNewSlot({...newSlot, slotDate: e.target.value})}
            />

            <input
              type="time"
              placeholder="Start Time"
              value={newSlot.startTime}
              onChange={(e) => setNewSlot({...newSlot, startTime: e.target.value})}
            />

            <input
              type="time"
              placeholder="End Time"
              value={newSlot.endTime}
              onChange={(e) => setNewSlot({...newSlot, endTime: e.target.value})}
            />

          </div>

          <div className="form-row">

            <select
              value={newSlot.courtType}
              onChange={(e) => setNewSlot({...newSlot, courtType: e.target.value})}
            >

              <option value="HALF_COURT">Half Court</option>
              <option value="FULL_COURT">Full Court</option>

            </select>

            <select
              value={newSlot.status}
              onChange={(e) => setNewSlot({...newSlot, status: e.target.value})}
            >

              <option value="AVAILABLE">Available</option>
              <option value="BOOKED">Booked</option>
              <option value="UNAVAILABLE">Unavailable</option>

            </select>

            <button
              className="save-slot-btn"
              onClick={addSlot}
            >
              Save Slot
            </button>

          </div>

        </div>

      )}



      {/* SLOT TABLE */}

      <div className="slot-table-wrapper">

        {loading ?

          <p style={{ textAlign: "center" }}>Loading slots...</p>

          :

          <table className="slot-table">

            <thead>

              <tr>

                <th>ID</th>
                <th>Date</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Status</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {slots.length === 0 ?

                <tr>
                  <td colSpan="6">No slots available</td>
                </tr>

                :

                slots.map((s, i) => (
                  <tr key={i}>

                    <td>{s.slotId}</td>

                    <td>{s.slotDate}</td>

                    <td>{s.startTime}</td>

                    <td>{s.endTime}</td>

                    <td>

                      <span className={`slot-status ${(s.status || "").toLowerCase()}`}>

                        {s.status}

                      </span>

                    </td>

                    <td>

                      {s.status === "AVAILABLE" &&

                        <button
                          className="delete-btn"
                          onClick={() => deleteSlot(s.slotId)}
                        >

                          Delete

                        </button>

                      }

                    </td>

                  </tr>
                ))

              }

            </tbody>

          </table>

        }

      </div>

    </div>

  );

}

export default TimeSlotManager;