import React, { useEffect, useState } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import api from "../services/api";
import "../styles/Dashboard.css";
import TimeSlotManager from "../components/TimeSlotManager";

function AdminDashboard() {

const [bookings, setBookings] = useState([]);
const [totalRevenue, setTotalRevenue] = useState(0);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [activeTab, setActiveTab] = useState("bookings");


/* ================= FETCH BOOKINGS ================= */

const fetchData = async () => {

  try {

    setLoading(true);
    setError("");

    const response = await api.get("/api/bookings");

    console.log("API Response:", response.data);
    console.log("Response type:", typeof response.data);
    console.log("Is array?", Array.isArray(response.data));

    let data = response.data || [];

    // Ensure we have an array and clean circular references
    if (Array.isArray(data)) {
      data = data.map(booking => {
        const cleanBooking = {...booking};
        
        // Remove circular reference in payment.booking
        if (cleanBooking.payment?.booking) {
          cleanBooking.payment.booking = null;
        }
        
        return cleanBooking;
      });
    } else {
      console.log("❌ Data is not an array, using empty array");
      data = [];
    }

    console.log("✅ Cleaned data:", data);
    console.log("✅ Setting bookings state...");
    setBookings(data);
    console.log("✅ Bookings state set, current length:", data.length);

    const revenue = data.reduce((sum, b) => {
      const amount = b.totalAmount || b.amount || b?.payment?.amount || 0;
      return sum + Number(amount);
    }, 0);

    setTotalRevenue(revenue);

  } catch (err) {

    console.error(err);
    setError("Failed to load bookings");

  } finally {

    setLoading(false);

  }
};


/* ================= LOAD DATA ================= */

useEffect(() => {

  fetchData();

}, []);


/* ================= CANCEL BOOKING ================= */

const cancelBooking = async (id) => {

  try {

    await api.delete(`/api/bookings/${id}`);

    alert("Booking Cancelled");

    fetchData();

  } catch (err) {

    console.error(err);
    alert("Cancel failed");

  }

};


/* ================= DOWNLOAD PDF ================= */

const downloadPDF = () => {

  if (!bookings.length) {
    alert("No bookings available");
    return;
  }

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Sportingo Turf Booking Report", 14, 15);

  const tableData = bookings.map((b) => [
    b.bookingId,
    b.customerName,
    b.customerPhone,
    b.courtType,
    b.bookingDate,
    `₹${b.payment?.amount || b.totalAmount || 0}`,
    b.bookingStatus
  ]);

  autoTable(doc, {
    head: [["ID", "Name", "Phone", "Court", "Date", "Amount", "Status"]],
    body: tableData,
    startY: 25
  });

  doc.save("booking_report.pdf");

};


/* ================= REPORT CALCULATIONS ================= */

const today = new Date().toISOString().split("T")[0];

const confirmed =
bookings.filter(b => b.bookingStatus === "CONFIRMED").length;

const cancelled =
bookings.filter(b => b.bookingStatus === "CANCELLED").length;

const todayBookings =
bookings.filter(b => b.bookingDate === today).length;

const avgPayment =
bookings.length > 0
? Math.round(totalRevenue / bookings.length)
: 0;


/* ================= UI ================= */

return (

<div className="dashboard-container">

<h1>📊 Admin Dashboard</h1>


{/* TAB NAVIGATION */}

<div className="tab-navigation">

<button
className={activeTab==="bookings" ? "tab-btn active" : "tab-btn"}
onClick={() => setActiveTab("bookings")}
>
📋 Bookings
</button>

<button
className={activeTab==="slots" ? "tab-btn active" : "tab-btn"}
onClick={() => setActiveTab("slots")}
>
⏰ Time Slots
</button>

<button
className={activeTab==="reports" ? "tab-btn active" : "tab-btn"}
onClick={() => setActiveTab("reports")}
>
📊 Reports
</button>

</div>



{/* BOOKINGS TAB */}

{activeTab === "bookings" && (
<>
{console.log("🎯 Rendering bookings tab, bookings length:", bookings.length)}
{console.log("🎯 Current bookings state:", bookings)}

{error && <div className="error-box">{error}</div>}

<div className="stats-grid">

<div className="stat-card">
<h3>Total Revenue</h3>
<p>₹{totalRevenue}</p>
</div>

<div className="stat-card">
<h3>Total Bookings</h3>
<p>{bookings.length}</p>
</div>

<div className="stat-card">
<h3>Today's Bookings</h3>
<p>{todayBookings}</p>
</div>

<div className="stat-card">
<h3>Confirmed</h3>
<p>{confirmed}</p>
</div>

</div>


<div className="table-wrapper">

{loading ? (

<p style={{textAlign:"center"}}>Loading bookings...</p>

) : (

<table>

<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Phone</th>
<th>Court</th>
<th>Date</th>
<th>Amount</th>
<th>Status</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{bookings.length === 0 ? (

<tr>
<td colSpan="8">No bookings found</td>
</tr>

) : (

bookings.map((b) => (

<tr key={b.bookingId}>

<td>{b.bookingId}</td>
<td>{b.customerName}</td>
<td>{b.customerPhone}</td>
<td>{b.courtType}</td>
<td>{b.bookingDate}</td>
<td>₹{b.payment?.amount || b.totalAmount || 0}</td>

<td>
<span className={`status ${b.bookingStatus?.toLowerCase()}`}>
{b.bookingStatus}
</span>
</td>

<td>

{b.bookingStatus === "CONFIRMED" && (

<button
className="small-btn cancel-btn"
onClick={() => cancelBooking(b.bookingId)}
>
Cancel
</button>

)}

</td>

</tr>

))

)}

</tbody>

</table>

)}

</div>


<div className="pdf-bottom">
<button className="small-btn" onClick={downloadPDF}>
📄 Download PDF
</button>
</div>

</>

)}



{/* TIME SLOT TAB */}

{activeTab === "slots" && <TimeSlotManager/>}



{/* REPORTS TAB */}

{activeTab === "reports" && (

<div className="report-grid">

<div className="report-card">
<h3>💳 Payment Summary</h3>
<p>Total Revenue : ₹{totalRevenue}</p>
<p>Total Bookings : {bookings.length}</p>
<p>Average Payment : ₹{avgPayment}</p>
</div>

<div className="report-card">
<h3>📈 Booking Analysis</h3>
<p>Confirmed : {confirmed}</p>
<p>Cancelled : {cancelled}</p>
<p>Today's Bookings : {todayBookings}</p>
</div>

</div>

)}

</div>

);

}

export default AdminDashboard;