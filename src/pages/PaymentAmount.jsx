import { useState } from "react";
import { ArrowLeft, ArrowRight, Delete, MoreVertical } from "lucide-react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import Avatar from "../components/Avatar";
import { formatMobileNumber } from "../utils/contact";

export default function PaymentAmount() {
  const location = useLocation();
  const navigate = useNavigate();
  const attempt = location.state?.attempt;
  const [amount, setAmount] = useState(String(attempt?.amount || ""));
  const [message, setMessage] = useState(attempt?.message || "");
  const [error, setError] = useState("");

  if (!attempt) return <Navigate to="/pay" replace />;

  const recipient = {
    name: attempt.recipientName || attempt.recipientId || "Recipient",
    initials: (attempt.recipientName || attempt.recipientId || "?")
      .charAt(0)
      .toUpperCase(),
    color: "indigo",
  };

  function updateAmount(value) {
    const next = value.replace(/[^\d.]/g, "");
    if ((next.match(/\./g) || []).length > 1) return;
    setAmount(next);
    setError("");
  }

  function continueToPayment(event) {
    event.preventDefault();
    if (!Number(amount) || Number(amount) <= 0) {
      setError("Enter an amount greater than ₹0.");
      return;
    }

    navigate("/payment/confirm", {
      state: {
        attempt: {
          ...attempt,
          amount: Number(amount),
          message: message.trim(),
        },
      },
    });
  }

  function pressKey(key) {
    if (key === "delete") {
      updateAmount(amount.slice(0, -1));
    } else if (key === ".") {
      if (!amount.includes(".")) updateAmount(amount ? `${amount}.` : "0.");
    } else {
      updateAmount(`${amount}${key}`);
    }
  }

  return (
    <div className="payment-flow-page amount-entry-page">
      <header className="flow-header">
        <button
          aria-label="Go back"
          className="icon-button"
          onClick={() => navigate(-1)}
          type="button"
        >
          <ArrowLeft size={21} />
        </button>
        {/* <span>Enter amount</span> */}
        <button
          aria-label="More options"
          className="icon-button"
          onClick={() => setError("This is a local payment simulation.")}
          type="button"
        >
          <MoreVertical size={20} />
        </button>
      </header>

      <form className="amount-entry-form" onSubmit={continueToPayment}>
        <main className="amount-entry-content">
          <div className="amount-entry-recipient">
            <Avatar contact={recipient} size="large" />
            <span>Paying</span>
            <strong>{recipient.name}</strong>
            <small>
              {attempt.recipientMobile
                ? formatMobileNumber(attempt.recipientMobile)
                : attempt.recipientType === "mobile"
                  ? formatMobileNumber(attempt.recipientId)
                  : "Contact number unavailable"}
            </small>
          </div>

          <label className="amount-entry-value">
            <span aria-hidden="true">₹</span>
            <span className="visually-hidden">Amount in rupees</span>

            <input
              aria-label="Amount in rupees"
              autoComplete="off"
              autoFocus
              inputMode="decimal"
              onChange={(event) => updateAmount(event.target.value)}
              placeholder="0"
              size={Math.max(amount.length, 1)}
              value={amount}
            />
          </label>

          <label className="amount-entry-note">
            <span className="visually-hidden">Add a note (optional)</span>
            <input
              maxLength={70}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Add a note"
              value={message}
            />
          </label>

          {error && (
            <p className="field-error confirm-error" role="alert">
              {error}
            </p>
          )}

          <button
            aria-label="Continue to payment"
            className="amount-entry-next"
            type="submit"
          >
            <ArrowRight size={23} />
          </button>
        </main>

        <div aria-label="Amount keypad" className="amount-keypad">
          {[
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            ".",
            "0",
            "delete",
          ].map((key) => (
            <button
              aria-label={key === "delete" ? "Delete last digit" : key}
              key={key}
              onClick={() => pressKey(key)}
              type="button"
            >
              {key === "delete" ? <Delete size={21} /> : key}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}
