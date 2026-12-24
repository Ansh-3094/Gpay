import {
  BadgeCheck,
  ChevronDown,
  CircleHelp,
  Landmark,
  MoreVertical,
  X,
} from "lucide-react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import Avatar from "../components/Avatar";
import { useApp } from "../hooks/useApp";
import { formatMobileNumber } from "../utils/contact";
import { formatRupees } from "../utils/paymentSimulator";

export default function PaymentConfirm() {
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const attempt = location.state?.attempt;

  if (!attempt) return <Navigate to="/pay" replace />;
  if (!Number(attempt.amount) || Number(attempt.amount) <= 0) {
    return <Navigate replace to="/payment/amount" state={{ attempt }} />;
  }

  const recipient = {
    name: attempt.recipientName || attempt.recipientId || "Recipient",
    initials: (attempt.recipientName || attempt.recipientId || "?")
      .charAt(0)
      .toUpperCase(),
    color: "indigo",
  };

  function editPayment() {
    navigate("/payment/amount", { state: { attempt } });
  }

  return (
    <div className="payment-flow-page payment-review-page">
      <header className="payment-review-header">
        <button
          aria-label="Close payment"
          className="icon-button"
          onClick={() => navigate(-1)}
          type="button"
        >
          <X size={21} />
        </button>
        <div className="payment-review-header-actions">
          <button
            aria-label="Payment help"
            className="icon-button"
            onClick={() => showToast("This is a local payment simulation.")}
            type="button"
          >
            <CircleHelp size={20} />
          </button>
          <button
            aria-label="More payment options"
            className="icon-button"
            onClick={() => showToast("This is a local payment simulation.")}
            type="button"
          >
            <MoreVertical size={20} />
          </button>
        </div>
      </header>

      <main className="payment-review-content">
        <div className="confirm-recipient">
          <Avatar contact={recipient} size="large" />
          <span className="payment-review-caption">Paying</span>
          <div className="payment-review-name">
            <h1>{recipient.name}</h1>
            <BadgeCheck aria-label="Verified contact" size={15} />
          </div>
          <p>
            {attempt.recipientMobile
              ? formatMobileNumber(attempt.recipientMobile)
              : attempt.recipientType === "mobile"
                ? formatMobileNumber(attempt.recipientId)
                : "Contact number unavailable"}
          </p>
        </div>

        <strong className="payment-review-amount">
          {formatRupees(attempt.amount)}
        </strong>
        <button
          className="payment-add-note"
          onClick={editPayment}
          type="button"
        >
          {attempt.message || "Add note"}
        </button>
      </main>

      <footer className="payment-review-footer">
        <section className="payment-method">
          <span className="payment-method-title">Select payment method</span>
          <div className="confirm-account-card">
            <span
              aria-label="UCO Bank logo"
              className="bank-mark uco-bank-logo"
              role="img"
            >
              <Landmark aria-hidden="true" size={18} />
              <small>UCO</small>
            </span>
            <span>
              <strong>UCO Bank 7300</strong>
              <small>
                Balance:{" "}
                <button
                  className="balance-check-button"
                  onClick={() =>
                    showToast("Balance check is unavailable in this demo.")
                  }
                  type="button"
                >
                  Check now
                </button>
              </small>
            </span>
            <ChevronDown aria-hidden="true" size={18} />
          </div>
        </section>

        {/* <p className="payment-review-demo">
          Demo only · No payment service is contacted
        </p> */}
        <button
          className="primary-button w-full payment-pin-button"
          onClick={() => navigate("/payment/pin", { state: { attempt } })}
          type="button"
        >
          {/* <span aria-hidden="true" className="pin-button-label">
           
          </span> */}
          Pay {formatRupees(attempt.amount)}
        </button>
        
      
        {/* <span
          aria-label="UPI payment simulation"
          className="payment-review-upi"
        >
          UPI
        </span> */}
      </footer>
    </div>
  );
}
