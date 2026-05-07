import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { downloadReceipt, previewReceipt } from "../components/ReceiptGenerator";
import "../styles/Booking.css";

function Receipt() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state?.bookingData;
  const paymentData = location.state?.paymentData;

  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (!bookingData) {
      navigate("/");
      return;
    }
    
    // Generate preview URL
    const url = previewReceipt(bookingData, paymentData || {});
    setPreviewUrl(url);
  }, [bookingData, paymentData, navigate]);

  const handleDownload = () => {
    downloadReceipt(bookingData, paymentData || {});
  };

  const handlePrint = () => {
    if (previewUrl) {
      const printWindow = window.open(previewUrl, '_blank');
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  };

  if (!bookingData) {
    return (
      <div className="booking-container">
        <div className="booking-card">
          <h2>⚠️ Error</h2>
          <p>No receipt data found.</p>
          <button onClick={() => navigate("/")}>Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-container">
      <div className="booking-card">
        <h2>📄 Booking Receipt</h2>

        <div className="slot-info">
          <p><b>Booking ID:</b> #{bookingData.bookingId}</p>
          <p><b>Customer Name:</b> {bookingData.customerName}</p>
          <p><b>Phone:</b> {bookingData.customerPhone || "N/A"}</p>
          <p><b>Date:</b> {bookingData.bookingDate}</p>
          <p><b>Time:</b> {bookingData.startTime} - {bookingData.endTime}</p>
          <p><b>Court Type:</b> {bookingData.courtType}</p>
          <p><b>Amount:</b> ₹{bookingData.amount}</p>
          {paymentData && (
            <>
              <p><b>Payment Mode:</b> {paymentData.paymentMode}</p>
              <p><b>Transaction ID:</b> {paymentData.transactionId || "CASH_PAYMENT"}</p>
            </>
          )}
        </div>

        <div className="receipt-actions" style={{ 
          display: 'flex', 
          gap: '10px', 
          flexDirection: 'column',
          marginTop: '20px'
        }}>
          <button
            onClick={handleDownload}
            style={{
              background: '#007bff',
              color: 'white',
              border: 'none',
              padding: '12px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            📥 Download Receipt
          </button>

          <button
            onClick={handlePrint}
            style={{
              background: '#28a745',
              color: 'white',
              border: 'none',
              padding: '12px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            🖨️ Print Receipt
          </button>

          {previewUrl && (
            <button
              onClick={() => window.open(previewUrl, '_blank')}
              style={{
                background: '#17a2b8',
                color: 'white',
                border: 'none',
                padding: '12px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              👁️ View Receipt
            </button>
          )}
        </div>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button
            onClick={() => navigate("/")}
            style={{
              background: '#6c757d',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default Receipt;
