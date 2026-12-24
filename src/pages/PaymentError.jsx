import { ArrowLeft, MoreVertical } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { useApp } from "../hooks/useApp";

export default function PaymentError() {
  const navigate = useNavigate();
  const { lastPayment, showToast } = useApp();

  if (!lastPayment) return <Navigate to="/" replace />;

  function goBack() {
    navigate(-1);
  }

  return (
    <div className="payment-flow-page network-error-page">
      <header className="network-error-header">
        <button
          aria-label="Go back"
          className="icon-button"
          onClick={goBack}
          type="button"
        >
          <ArrowLeft size={25} />
        </button>
        <button
          aria-label="More options"
          className="icon-button"
          onClick={() =>
            showToast("This is a demo account. No bank service was contacted.")
          }
          type="button"
        >
          <MoreVertical size={23} />
        </button>
      </header>

      <main className="network-error-content">
        {/* <span className="network-error-demo-label">DEMO ACCOUNT</span> */}
        <h1>Your bank network is down</h1>
        <p>
          Can&apos;t make payment right now. Try again later. You can still make
          payments.
        </p>
        {/* <small>No payment was sent. This is a local simulation.</small> */}
      </main>

      <footer className="network-error-footer">
        <button
          className="network-error-go-back"
          onClick={goBack}
          type="button"
        >
          Go back
        </button>
      </footer>
    </div>
  );
}
