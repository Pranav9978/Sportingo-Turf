import { useState } from "react";
import "../styles/Payment.css"; // reusing payment styles

function Recharge() {
  const [amount, setAmount] = useState("");
  const [cashback, setCashback] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleRecharge = () => {
    const amt = parseInt(amount);

    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    let cashbackAmount = 0;

    if (amt < 100) {
      cashbackAmount = 0;
    } else if (amt >= 100 && amt <= 299) {
      cashbackAmount = 20;
    } else if (amt >= 300 && amt <= 499) {
      cashbackAmount = 50;
    } else if (amt >= 500) {
      cashbackAmount = 100;
    }

    const total = amt - cashbackAmount;

    setCashback(cashbackAmount);
    setTotalAmount(total);
    setShowResult(true);
  };

  return (
    <div className="card payment-card">
      <h2>💰 Recharge Wallet</h2>

      <input
        type="number"
        placeholder="Enter Amount to recharge"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleRecharge}>Calculate Cashback</button>

      {showResult && (
        <div className="recharge-result">
          <h3>Recharge Summary</h3>
          <p>
            <strong>Amount:</strong> ₹{amount}
          </p>
          {cashback > 0 ? (
            <>
              <p style={{ color: "green" }}>
                <strong>Cashback:</strong> ₹{cashback} ✓
              </p>
              <p style={{ fontSize: "18px", fontWeight: "bold" }}>
                Total After Cashback: ₹{totalAmount}
              </p>
            </>
          ) : (
            <p style={{ color: "#666" }}>
              <strong>Cashback:</strong> No Cashback
            </p>
          )}
          <p style={{ fontSize: "12px", color: "#999", marginTop: "15px" }}>
            💡 Cashback Tiers: 100-299 (₹20) | 300-499 (₹50) | 500+ (₹100)
          </p>
        </div>
      )}
    </div>
  );
}

export default Recharge;
