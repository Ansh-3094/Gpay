import { useState } from "react";
import {
  ArrowRight,
  CircleAlert,
  ContactRound,
  Delete,
  X,
} from "lucide-react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../hooks/useApp";

const pinKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

function formatDemoAmount(amount) {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
}

export default function PaymentPin() {
  const location = useLocation();
  const navigate = useNavigate();
  const { processing, submitPayment } = useApp();
  const attempt = location.state?.attempt;
  const [demoPin, setDemoPin] = useState("");
  const [error, setError] = useState("");

  if (!attempt) return <Navigate to="/pay" replace />;
  if (!Number(attempt.amount) || Number(attempt.amount) <= 0) {
    return <Navigate replace to="/payment/amount" state={{ attempt }} />;
  }

  function addDigit(digit) {
    setDemoPin((current) => (current.length < 4 ? `${current}${digit}` : current));
    setError("");
  }

  function removeDigit() {
    setDemoPin((current) => current.slice(0, -1));
    setError("");
  }

  function submitDemoPayment(event) {
    event.preventDefault();
    if (demoPin.length !== 4) {
      setError("Enter any 4 digits for this. Never use your real UPI PIN.");
      return;
    }

    setDemoPin("");
    setError("");
    submitPayment(attempt, navigate);
  }

  return (
    <div className="payment-flow-page upi-pin-page">
      <header className="upi-pin-header">
        <div className="upi-pin-brand">
          <strong aria-label="UPI demo">UPI</strong>
          <small>UNIFIED PAYMENTS INTERFACE</small>
          <span>UCO Bank</span>
          
        </div>
        <button
          aria-label="Close demo PIN"
          className="icon-button"
          disabled={processing}
          onClick={() => navigate(-1)}
          type="button"
        >
          <X size={23} />
        </button>
      </header>

      <section className="upi-pin-payment-summary" aria-label="Demo payment">
        <div>
          <strong>Pay ₹{formatDemoAmount(attempt.amount)}</strong>
          <span>To {attempt.recipientName || "Recipient"}</span>
        </div>
        <span className="upi-pin-transfer-icon" aria-hidden="true">
          <span>₹</span>
          <ArrowRight size={17} />
          <ContactRound size={20} />
        </span>
      </section>

      <main className="upi-pin-main">
        <h1>Enter your PIN</h1>
        <div
          aria-label={`${demoPin.length} of 4 demo PIN digits entered`}
          className="upi-pin-dots"
          role="img"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <span
              aria-hidden="true"
              className={index < demoPin.length ? "is-filled" : ""}
              key={index}
            />
          ))}
        </div>
        {error && (
          <p className="field-error upi-pin-error" role="alert">
            {error}
          </p>
        )}
      </main>

      <form className="upi-pin-form" onSubmit={submitDemoPayment}>
        <p className="upi-pin-warning">
          <CircleAlert aria-hidden="true" size={15} />
          Never enter your UPI PIN to receive money
        </p>
        <div aria-label="Demo PIN keypad" className="upi-pin-keypad">
          {pinKeys.map((digit) => (
            <button
              disabled={processing}
              key={digit}
              onClick={() => addDigit(digit)}
              type="button"
            >
              {digit}
            </button>
          ))}
          <button
            aria-label="Delete last digit"
            className="upi-pin-delete"
            disabled={processing}
            onClick={removeDigit}
            type="button"
          >
            <Delete size={21} />
          </button>
          <button
            disabled={processing}
            onClick={() => addDigit("0")}
            type="button"
          >
            0
          </button>
          <button
            className="upi-pin-pay"
            disabled={processing}
            type="submit"
          >
            {processing ? (
              <>
                <span className="spinner" /> Processing
              </>
            ) : (
              "Pay"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
