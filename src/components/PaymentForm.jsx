import { useState } from "react";
import {
  IndianRupee,
  MessageSquareText,
  Search,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Avatar from "./Avatar";
import { contacts } from "../data/mockData";
import { formatMobileNumber } from "../utils/contact";

const tabs = [
  { id: "people", label: "People" },
  { id: "upi", label: "UPI ID" },
  { id: "mobile", label: "Mobile" },
  { id: "bank", label: "Bank" },
];

export default function PaymentForm({
  initialRecipient = "",
  initialName = "",
  initialType = "upi",
  initialQuery = "",
}) {
  const navigate = useNavigate();
  const initialTab = ["mobile", "bank"].includes(initialType)
    ? initialType
    : initialType === "qr"
      ? "upi"
      : "people";
  const [tab, setTab] = useState(initialTab);
  const [recipientId, setRecipientId] = useState(initialRecipient);
  const [recipientName, setRecipientName] = useState(initialName);
  const [contactFilter, setContactFilter] = useState(initialQuery);
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const matchingContacts = contacts.filter((contact) =>
    `${contact.name} ${contact.upi} ${contact.mobile}`
      .toLowerCase()
      .includes(contactFilter.toLowerCase()),
  );
  const matchedContact = contacts.find(
    (contact) =>
      contact.upi === recipientId ||
      contact.mobile.replace(/\D/g, "") === recipientId.replace(/\D/g, ""),
  );

  function chooseContact(contact) {
    if (!contact) {
      setTab("upi");
      return;
    }

    navigate(
      `/contact?recipient=${encodeURIComponent(contact.upi)}&name=${encodeURIComponent(contact.name)}`,
    );
  }

  function submit(event) {
    event.preventDefault();
    setError("");

    if (!recipientId.trim()) {
      setError(
        tab === "mobile"
          ? "Enter a mobile number to continue."
          : tab === "bank"
            ? "Enter a  account reference."
            : "Enter a UPI ID or choose a person.",
      );
      return;
    }
    if (tab === "mobile" && recipientId.replace(/\D/g, "").length < 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (tab === "upi" && !recipientId.includes("@") && !initialRecipient) {
      setError("Enter a valid UPI ID, for example name@bank.");
      return;
    }
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setError("Enter an amount greater than ₹0.");
      return;
    }

    navigate("/payment/confirm", {
      state: {
        attempt: {
          recipientId: recipientId.trim(),
          recipientName:
            matchedContact?.fullName ||
            recipientName.trim() ||
            recipientId.trim(),
          recipientMobile:
            matchedContact?.mobile || (tab === "mobile" ? recipientId.trim() : ""),
          recipientType:
            tab === "mobile" || tab === "bank"
              ? tab
              : initialType === "qr"
                ? "qr"
                : tab,
          amount: Number(amount),
          message: message.trim(),
        },
      },
    });
  }

  return (
    <form className="payment-form" onSubmit={submit}>
      <div className="payment-tabs" role="tablist" aria-label="Recipient type">
        {tabs.map((item) => (
          <button
            aria-selected={tab === item.id}
            className={
              tab === item.id ? "payment-tab is-active" : "payment-tab"
            }
            key={item.id}
            onClick={() => {
              setTab(item.id);
              setError("");
            }}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "people" && !initialRecipient && (
        <div className="recipient-picker">
          <p className="field-label">Choose a contact</p>
          <span className="input-with-icon contact-search-input">
            <Search aria-hidden="true" size={17} />
            <input
              aria-label="Search contacts"
              onChange={(event) => setContactFilter(event.target.value)}
              placeholder="Search by name or UPI ID"
              value={contactFilter}
            />
          </span>
          <div className="recipient-scroll">
            {matchingContacts.slice(0, 6).map((contact) => (
              <button
                aria-pressed={recipientId === contact.upi}
                className={`recipient-option${recipientId === contact.upi ? " selected" : ""}`}
                key={contact.upi}
                onClick={() => chooseContact(contact)}
                type="button"
              >
                <Avatar contact={contact} size="medium" />
                <span>{contact.name}</span>
              </button>
            ))}
          </div>
          {matchingContacts.length === 0 && (
            <p className="empty-contact-search">
              No matching contacts. Try a UPI ID or mobile number instead.
            </p>
          )}
        </div>
      )}

      {(tab !== "people" || initialRecipient || recipientId) && (
        <label className="form-field">
          <span className="field-label">
            {tab === "mobile"
              ? "Mobile number"
              : tab === "bank"
                ? "Account reference"
                : tab === "upi"
                  ? "UPI ID"
                  : "Recipient"}
          </span>
          <span className="input-with-icon">
            <UserRound aria-hidden="true" size={18} />
            <input
              autoComplete="off"
              inputMode={tab === "mobile" ? "tel" : "text"}
              onChange={(event) => {
                setRecipientId(event.target.value);
                setRecipientName("");
              }}
              placeholder={
                tab === "mobile"
                  ? "+91 00000 00000"
                  : tab === "bank"
                    ? "Sample beneficiary reference"
                    : "name@bank"
              }
              value={recipientId}
            />
          </span>
        </label>
      )}

      {recipientName && (
        <div className="recipient-confirmation">
          <Avatar
            contact={contacts.find((contact) => contact.name === recipientName)}
            size="small"
          />
          <div>
            <strong>{recipientName}</strong>
            <span>
              {matchedContact?.mobile
                ? formatMobileNumber(matchedContact.mobile)
                : tab === "mobile"
                  ? formatMobileNumber(recipientId)
                  : "Contact number unavailable"}
            </span>
          </div>
          <span className="-badge"></span>
        </div>
      )}

      <label className="form-field amount-field">
        <span className="field-label">Amount</span>
        <span className="input-with-icon amount-input">
          <IndianRupee aria-hidden="true" size={19} />
          <input
            inputMode="decimal"
            min="1"
            onChange={(event) =>
              setAmount(event.target.value.replace(/[^\d.]/g, ""))
            }
            placeholder="0"
            step="0.01"
            type="number"
            value={amount}
          />
        </span>
      </label>

      <label className="form-field">
        <span className="field-label">
          Message <span className="field-optional">Optional</span>
        </span>
        <span className="input-with-icon">
          <MessageSquareText aria-hidden="true" size={18} />
          <input
            maxLength={70}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="What's this for?"
            value={message}
          />
        </span>
      </label>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      <div className="-inline-note">
        <span/>
      
      </div>
      <button className="primary-button w-full" type="submit">
        Continue
      </button>
    </form>
  );
}
