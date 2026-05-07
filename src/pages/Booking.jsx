import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { bookingAPI } from "../services/api";
import { checkServerStatus } from "../utils/backendTest";
import "../styles/Booking.css";

function Booking() {

  const navigate = useNavigate();
  const location = useLocation();

  const slot = location.state;

  const [booking, setBooking] = useState({
    customerName: "",
    customerPhone: "",
    courtType: "HALF_COURT",
    bookingDate: "",
    startTime: "",
    endTime: ""
  });

  // 🔥 Load slot data and check backend connectivity
  useEffect(() => {
    if (!slot) {
      navigate("/slots");
      return;
    }

    // Check if backend server is running
    checkServerStatus().then(isRunning => {
      if (!isRunning) {
        console.warn("Backend server is not running on port 8080");
      }
    });

    setBooking(prev => ({
      ...prev,
      bookingDate: slot.bookingDate,
      startTime: slot.startTime,
      endTime: slot.endTime
    }));

  }, [slot, navigate]);

  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value
    });
  };

  const getPrice = () => {
    return booking.courtType === "FULL_COURT" ? 1200 : 700;
  };

  const bookNow = async () => {
    try {
      console.log("Calling booking API...");
      console.log("Slot ID:", slot?.slotId);
      
      const bookingData = {
        customerName: booking.customerName,
        customerPhone: booking.customerPhone,
        courtType: booking.courtType,
        bookingDate: booking.bookingDate,
        startTime: booking.startTime,
        endTime: booking.endTime,
        totalAmount: getPrice(),
        slotId: slot?.slotId
      };
      
      console.log("Booking data:", bookingData);
      
      let response;
      
      // Try the main endpoint first
      try {
        response = await bookingAPI.createBooking(slot.slotId, bookingData);
      } catch (error) {
        console.log("Main endpoint failed, trying alternative endpoints...");
        
        // Try alternative endpoint
        try {
          response = await bookingAPI.createBookingAlternative(slot.slotId, bookingData);
        } catch (altError) {
          console.log("Alternative endpoint failed, trying v2 endpoint...");
          
          // Try v2 endpoint
          response = await bookingAPI.createBookingV2(bookingData);
        }
      }

      const savedBooking = response.data;

      // 🔥 PASS FULL DATA TO PAYMENT PAGE
      navigate("/payment", {
        state: {
          bookingId: savedBooking.bookingId,
          amount: savedBooking.totalAmount,
          customerName: booking.customerName,
          customerPhone: booking.customerPhone,
          courtType: booking.courtType,
          bookingDate: booking.bookingDate,
          startTime: booking.startTime,
          endTime: booking.endTime
        }
      });

    } catch (error) {
      console.error("Booking Error:", error);
      console.error("Error status:", error.response?.status);
      console.error("Error data:", error.response?.data);
      console.error("Request URL:", error.config?.url);
      
      let errorMessage = "Booking failed. Please try again.";
      
      if (error.response?.status === 404) {
        errorMessage = "Booking endpoint not found. Please check if the backend server is running on port 8080.";
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      alert(errorMessage);
    }
  };

  return (
    <div className="booking-container">
      <div className="booking-card">

        <h2>Confirm Booking</h2>

        <div className="slot-info">
          <p><b>Date:</b> {booking.bookingDate}</p>
          <p><b>Time:</b> {booking.startTime} - {booking.endTime}</p>
        </div>

        <input
          type="text"
          name="customerName"
          placeholder="Your Name"
          value={booking.customerName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="customerPhone"
          placeholder="Phone Number"
          value={booking.customerPhone}
          onChange={handleChange}
        />

        <select
          name="courtType"
          value={booking.courtType}
          onChange={handleChange}
        >
          <option value="HALF_COURT">Half Court (₹700)</option>
          <option value="FULL_COURT">Full Court (₹1200)</option>
        </select>

        <div className="total-price">
          Total Amount: ₹{getPrice()}
        </div>

        <button type="button" onClick={bookNow}>
          Book Now
        </button>

      </div>
    </div>
  );
}

export default Booking;
