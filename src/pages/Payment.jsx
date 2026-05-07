import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { paymentAPI } from "../services/api";
import { checkServerStatus } from "../utils/backendTest";
import { downloadReceipt } from "../components/ReceiptGenerator";
import jsPDF from "jspdf";
import "../styles/Booking.css";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state;

  const [payment, setPayment] = useState({
    paymentMode: "ONLINE",
    transactionId: ""
  });

  const [processing, setProcessing] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);

  // Check backend connectivity on component mount
  useEffect(() => {
    checkServerStatus().then(isRunning => {
      if (!isRunning) {
        console.warn("Backend server is not running on port 8080");
      }
    });
  }, []);

  const handleChange = (e) => {
    setPayment({
      ...payment,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 ENHANCED PDF RECEIPT GENERATION FUNCTION
  const generatePDF = () => {
    downloadReceipt(bookingData, payment);
  };

  const processPayment = async () => {
    if (!bookingData?.bookingId) {
      alert("Booking ID is missing. Please go back and create a booking first.");
      return;
    }

    if (payment.paymentMode === "ONLINE" && !payment.transactionId) {
      alert("Please enter Transaction ID for online payment");
      return;
    }

    setProcessing(true);

    try {
      console.log("Processing payment...");
      console.log("Booking ID:", bookingData.bookingId);
      
      const paymentData = {
        amount: bookingData.amount,
        paymentMode: payment.paymentMode,
        transactionId: payment.transactionId || "CASH_PAYMENT",
        bookingId: bookingData.bookingId
      };
      
      console.log("Payment data:", paymentData);
      
      let response;
      
      // Try the main endpoint first
      try {
        response = await paymentAPI.createPayment(bookingData.bookingId, paymentData);
      } catch (error) {
        console.log("Main payment endpoint failed, trying alternative endpoints...");
        
        // Try alternative endpoint
        try {
          response = await paymentAPI.createPaymentAlternative(bookingData.bookingId, paymentData);
        } catch (altError) {
          console.log("Alternative payment endpoint failed, trying v2 endpoint...");
          
          // Try v2 endpoint
          response = await paymentAPI.createPaymentV2(paymentData);
        }
      }

      alert("✅ Payment Successful! Booking Confirmed.");

      // 🔥 Download PDF after payment success
      generatePDF();
      
      // Set payment completed state
      setPaymentCompleted(true);

      // Navigate after a delay to allow user to see success message
      setTimeout(() => {
        navigate("/", { state: { bookingConfirmed: true } });
      }, 3000);

    } catch (error) {
      console.error("Payment Error:", error);
      console.error("Error status:", error.response?.status);
      console.error("Error data:", error.response?.data);
      console.error("Request URL:", error.config?.url);
      
      let errorMessage = "Payment failed. Please try again.";
      
      if (error.response?.status === 404) {
        errorMessage = "Payment endpoint not found. Please check if the backend server is running on port 8080.";
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      alert("❌ " + errorMessage);
    } finally {
      setProcessing(false);
    }
  };

  if (!bookingData) {
    return (
      <div className="booking-container">
        <div className="booking-card">
          <h2>⚠️ Error</h2>
          <p>No booking data found. Please create a booking first.</p>
          <button onClick={() => navigate("/slotlist")}>Go Back to Slots</button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-container">
      <div className="booking-card">
        <h2>💳 Payment</h2>

        <div className="slot-info">
          <p><b>Booking ID:</b> {bookingData.bookingId}</p>
          <p><b>Name:</b> {bookingData.customerName}</p>
          <p><b>Date:</b> {bookingData.bookingDate}</p>
          <p><b>Time:</b> {bookingData.startTime} - {bookingData.endTime}</p>
          <p><b>Court Type:</b> {bookingData.courtType}</p>
        </div>

        <select
          name="paymentMode"
          value={payment.paymentMode}
          onChange={handleChange}
        >
          <option value="ONLINE">Online Payment</option>
          <option value="CASH">Cash</option>
        </select>

        {payment.paymentMode === "ONLINE" && (
          <input
            type="text"
            name="transactionId"
            placeholder="Enter Transaction ID"
            value={payment.transactionId}
            onChange={handleChange}
          />
        )}

        <div className="total-price">
          Amount to Pay: ₹{bookingData.amount}
        </div>

        <div className="payment-buttons" style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
          <button
            type="button"
            onClick={processPayment}
            disabled={processing || paymentCompleted}
            style={{
              background: paymentCompleted ? '#28a745' : '#007bff',
              color: 'white',
              border: 'none',
              padding: '12px',
              borderRadius: '5px',
              cursor: processing || paymentCompleted ? 'not-allowed' : 'pointer',
              fontSize: '16px'
            }}
          >
            {processing ? "Processing..." : paymentCompleted ? "✅ Payment Completed" : "Complete Payment"}
          </button>

          {paymentCompleted && (
          <>
            <button
              type="button"
              onClick={() => navigate("/receipt", { 
                state: { 
                  bookingData: bookingData, 
                  paymentData: payment 
                } 
              })}
              style={{
                background: '#ffc107',
                color: '#212529',
                border: 'none',
                padding: '10px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              📋 View Full Receipt
            </button>
            
            <button
              type="button"
              onClick={generatePDF}
              style={{
                background: '#17a2b8',
                color: 'white',
                border: 'none',
                padding: '10px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              📄 Download Receipt Again
            </button>
          </>
        )}
        </div>

        {paymentCompleted && (
          <div style={{
            marginTop: '15px',
            padding: '10px',
            background: '#d4edda',
            border: '1px solid #c3e6cb',
            borderRadius: '5px',
            color: '#155724',
            textAlign: 'center'
          }}>
            🎉 Payment successful! Your receipt has been downloaded. Redirecting to home page...
          </div>
        )}
      </div>
    </div>
  );
}

export default Payment;
