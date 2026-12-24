import { useState } from "react";
import {
  ArrowRight,
  Bolt,
  CreditCard,
  Flame,
  Lightbulb,
  ReceiptText,
  Tv,
  Wifi,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";

const categories = [
  { name: "Electricity", Icon: Lightbulb, provider: "Metro Energy" },
  { name: "DTH / Cable TV", Icon: Tv, provider: " Cable" },
  { name: "Credit cards", Icon: CreditCard, provider: "Sample Card" },
  { name: "FASTag recharge", Icon: Bolt, provider: " FASTag" },
  { name: "Gas cylinder", Icon: Flame, provider: "City Gas" },
  { name: "Broadband / Landline", Icon: Wifi, provider: " Broadband" },
  { name: "Google Play", Icon: ReceiptText, provider: "Google Play " },
];

export default function Bills() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  const [selected, setSelected] = useState(
    categories.find((item) => item.name === initialCategory) || null,
  );
  const [customer, setCustomer] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function continueToPayment(event) {
    event.preventDefault();
    if (!selected) {
      setError("Choose a bill category to continue.");
      return;
    }
    if (!customer.trim()) {
      setError("Enter a sample customer or account reference.");
      return;
    }
    if (!Number(amount) || Number(amount) <= 0) {
      setError("Enter an amount greater than ₹0.");
      return;
    }
    navigate("/payment/confirm", {
      state: {
        attempt: {
          recipientName: `${selected.name} · ${selected.provider}`,
          recipientId: customer.trim(),
          recipientType: "bill",
          amount: Number(amount),
          message: "Bill payment · ",
        },
      },
    });
  }

  return (
    <div className="page-screen">
      <PageHeader title="Bills & recharges" backTo="/" />
      <div className="page-body">
        <div className="screen-intro">
          <span className="screen-kicker">LOCAL </span>
          <h2>Pay a bill</h2>
          <p>
            Use sample details only. Every payment attempt will fail in this
            simulator.
          </p>
        </div>

        <section className="page-section">
          <SectionTitle>Payment categories</SectionTitle>
          <div className="bill-picker-grid">
            {categories.map(({ name, Icon, provider }) => (
              <button
                aria-pressed={selected?.name === name}
                className={`bill-picker-item${selected?.name === name ? " selected" : ""}`}
                key={name}
                onClick={() => {
                  setSelected({ name, provider });
                  setError("");
                }}
                type="button"
              >
                <span>
                  <Icon size={20} />
                </span>
                <small>{name}</small>
              </button>
            ))}
          </div>
        </section>

        {selected && (
          <form className="bill-form" onSubmit={continueToPayment}>
            <h3>{selected.provider}</h3>
            <p>{selected.name} · provider</p>
            <label className="form-field">
              <span className="field-label">Customer reference</span>
              <input
                className="text-input"
                onChange={(event) => setCustomer(event.target.value)}
                placeholder="Enter a sample ID"
                value={customer}
              />
            </label>
            <label className="form-field">
              <span className="field-label">Amount</span>
              <span className="input-with-icon amount-input">
                <span className="rupee-mark">₹</span>
                <input
                  inputMode="decimal"
                  onChange={(event) =>
                    setAmount(event.target.value.replace(/[^\d.]/g, ""))
                  }
                  placeholder="0"
                  type="number"
                  value={amount}
                />
              </span>
            </label>
            {error && (
              <p className="field-error" role="alert">
                {error}
              </p>
            )}
            <p className="-inline-note">
              <span className="-dot" /> No real biller or payment service is
              contacted
            </p>
            <button className="primary-button w-full" type="submit">
              Continue to payment <ArrowRight size={16} />
            </button>
          </form>
        )}
        {!selected && error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
