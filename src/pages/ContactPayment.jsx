import { useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  MoreVertical,
  Phone,
  Send,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Avatar from "../components/Avatar";
import { contacts } from "../data/mockData";
import { useApp } from "../hooks/useApp";
import { formatMobileNumber } from "../utils/contact";

const Activity = [
  {
    direction: "outgoing",
    note: "",
    amount: "₹1,600",
    date: "14 Aug",
    status: "paid",
    detail: "",
  },
  {
    direction: "outgoing",
    note: "",
    amount: "₹200",
    date: "7 Nov, 5:53 pm",
    status: "failed",
    detail: "Payment was declined by your bank",
  },
  {
    direction: "outgoing",
    note: "Ramayan",
    amount: "₹200",
    date: "7 Nov, 5:53 pm",
    status: "paid",
    detail: "",
  },
];

export default function ContactPayment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const recipientId = searchParams.get("recipient") || "";
  const recipientName = searchParams.get("name") || recipientId || " contact";
  const contact = contacts.find((item) => item.upi === recipientId) || {
    name: recipientName,
    upi: recipientId,
    mobile: "",
    color: "orange",
    initials: recipientName.charAt(0).toUpperCase(),
  };
  const [message, setMessage] = useState("");
  const [sentMessages, setSentMessages] = useState([]);

  function openAmountEntry() {
    navigate("/payment/amount", {
      state: {
        attempt: {
          recipientName: contact.fullName || contact.name,
          recipientId: contact.upi,
          recipientMobile: contact.mobile,
          recipientType: "upi",
          amount: "",
          message: "",
        },
      },
    });
  }

  function sendMessage(event) {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;

    setSentMessages((current) => [...current, text]);
    setMessage("");
  }

  return (
    <div className="contact-chat-page">
      <header className="contact-chat-header">
        <button
          aria-label="Go back"
          className="chat-header-action"
          onClick={() => navigate(-1)}
          type="button"
        >
          <ArrowLeft size={22} />
        </button>
        <Avatar contact={contact} size="medium" />
        <button
          className="chat-contact-identity"
          onClick={() => showToast("Contact details are fictional  data.")}
          type="button"
        >
          <strong>{contact.name}</strong>
          <span>{formatMobileNumber(contact.mobile)}</span>
        </button>
        <button
          aria-label="Call contact"
          className="chat-header-action"
          onClick={() => showToast("Calling is not available in this local .")}
          type="button"
        >
          <Phone size={21} />
        </button>
        <button
          aria-label="More contact options"
          className="chat-header-action"
          onClick={() =>
            showToast("More contact options are not available in this .")
          }
          type="button"
        >
          <MoreVertical size={21} />
        </button>
      </header>

      <main className="contact-chat-content">
        {Activity.map((activity) => (
          <div
            className={`chat-activity-group is-${activity.direction}`}
            key={`${activity.date}-${activity.status}`}
          >
            <div className="chat-date-divider">
              <span>{activity.date}</span>
            </div>
            <article className="chat-payment-card">
              <span className="chat-payment-title">
                Payment to {contact.name.split(" ")[0]}
              </span>
              {activity.note && (
                <span className="chat-payment-note">{activity.note}</span>
              )}
              <strong className="chat-payment-amount">{activity.amount}</strong>
              <div className="chat-payment-status">
                <span
                  className={
                    activity.status === "failed"
                      ? "chat-failed-icon"
                      : "chat-paid-icon"
                  }
                >
                  {activity.status === "failed" ? "!" : "✓"}
                </span>
                <span>
                  {activity.status === "failed" ? "Failed" : "Paid"} ·{" "}
                  {activity.date.split(",")[0]}
                </span>
                <ChevronRight size={17} />
              </div>
              {activity.status === "failed" && (
                <>
                  <div className="chat-payment-divider" />
                  <span className="chat-payment-provider">Payment failed</span>
                  <span className="chat-payment-reference">
                    {activity.detail}
                  </span>
                </>
              )}
              {/* <button
                className="chat-learn-more"
                onClick={() => showToast("These are fictional sample records.")}
                type="button"
              >
                Learn more
              </button> */}
            </article>
          </div>
        ))}
        {sentMessages.map((text, index) => (
          <div className="chat-message-row" key={`${index}-${text}`}>
            <p>{text}</p>
            <span>Local </span>
          </div>
        ))}
      </main>

      <footer className="contact-chat-footer">
        <button
          className="chat-pay-button"
          onClick={openAmountEntry}
          type="button"
        >
          Pay
        </button>
        <form className="chat-message-form" onSubmit={sendMessage}>
          <input
            aria-label="Write a local  message"
            maxLength={140}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Message..."
            value={message}
          />
          <button
            aria-label="Send message"
            disabled={!message.trim()}
            type="submit"
          >
            <Send size={20} />
          </button>
        </form>
      </footer>
    </div>
  );
}
