import { useState } from "react";
import { ArrowRight, Phone, Smartphone } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useApp } from "../hooks/useApp";

const plans = [
  { amount: 199, details: "1.5 GB/day · 28 days" },
  { amount: 299, details: "2 GB/day · 28 days" },
  { amount: 599, details: "2 GB/day · 84 days" },
];

export default function Recharge() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [phone, setPhone] = useState(searchParams.get("number") || "");
  const [plan, setPlan] = useState(299);
  const [error, setError] = useState("");

  function continueToPayment(event) {
    event.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    navigate("/payment/confirm", {
      state: {
        attempt: {
          recipientName: "",
          recipientId: `+91 ${digits.slice(-10)}`,
          recipientType: "mobile",
          amount: plan,
          message: "Prepaid recharge · ",
        },
      },
    });
  }

  return (
    <div className="page-screen">
      <PageHeader title="Mobile recharge" backTo="/" />
      <div className="page-body">
        <div className="recharge-banner">
          <div>
            <strong>Recharge smarter</strong>
            <p>Explore sample plans in this frontend .</p>
            <button
              onClick={() =>
                document
                  .getElementById("recharge-plans")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              type="button"
            >
              View plans <ArrowRight size={14} />
            </button>
          </div>
          <img alt="" src="/assets/recharge-banner.png" />
        </div>

        <form className="recharge-form" onSubmit={continueToPayment}>
          <label className="form-field">
            <span className="field-label">Enter mobile number</span>
            <span className="input-with-icon phone-input">
              <span className="country-code">🇮🇳 +91</span>
              <input
                autoComplete="tel-national"
                inputMode="tel"
                maxLength={14}
                onChange={(event) => {
                  setPhone(event.target.value);
                  setError("");
                }}
                placeholder="00000 00000"
                value={phone}
              />
              <button
                aria-label="Select a saved contact"
                className="input-icon-action"
                onClick={() =>
                  showToast("Contact picker is not available in this browser .")
                }
                type="button"
              >
                <Phone size={18} />
              </button>
            </span>
          </label>
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}

          <section className="page-section recharge-plans" id="recharge-plans">
            <h2 className="section-heading">Choose a sample plan</h2>
            {plans.map((item) => (
              <button
                aria-pressed={plan === item.amount}
                className={`plan-option${plan === item.amount ? " selected" : ""}`}
                key={item.amount}
                onClick={() => setPlan(item.amount)}
                type="button"
              >
                <span className="plan-icon">
                  <Smartphone size={17} />
                </span>
                <span>
                  <strong>₹{item.amount}</strong>
                  <small>{item.details}</small>
                </span>
                <i className="radio-dot" />
              </button>
            ))}
          </section>
          <p className="-inline-note">
            <span className="-dot" /> No operator or payment network is
            contacted
          </p>
          <button className="primary-button w-full" type="submit">
            Continue to payment
          </button>
        </form>
      </div>
    </div>
  );
}
