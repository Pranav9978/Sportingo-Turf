import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import Receipt from "./pages/Receipt";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import Payment from "./pages/Payment";
import Recharge from "./pages/Recharge";
import SlotList from "./components/SlotList";
import DebugPanel from "./components/DebugPanel";

function App() {
  return (
    <BrowserRouter>
      <div className="app-main">

        <Navbar />

        {/* PAGE CONTENT */}
        <div className="page-content">
          <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/slotlist" element={<SlotList />} />

            <Route path="/booking" element={<Booking />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/receipt" element={<Receipt />} />

            {/* ADMIN */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/dashboard" element={<AdminDashboard />} />

            <Route path="/recharge" element={<Recharge />} />

          </Routes>
        </div>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;