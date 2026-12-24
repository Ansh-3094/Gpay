import { useState } from "react";
import {
  ChevronDown,
  CircleHelp,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useApp } from "../hooks/useApp";

const questions = [
  {
    question: "Is this a real payment app?",
    answer:
      "No. This is a frontend-only simulator. It does not connect to a bank, payment gateway, UPI network, or any external service.",
  },
  {
    question: "Why did my payment fail?",
    answer:
      "Every payment attempt is intentionally routed through a local  function that always returns a simulated bank server failure.",
  },
  {
    question: "Are my bank details or UPI PIN needed?",
    answer:
      "No. Never enter payment credentials here. The simulator does not collect UPI PINs, OTPs, passwords, or real banking information.",
  },
  {
    question: "Can I scan a QR code?",
    answer:
      "Yes. Allow camera access on the scan screen or upload an image. A decoded QR only opens the local  confirmation flow.",
  },
];

export default function Help() {
  const [openQuestion, setOpenQuestion] = useState(0);
  const { showToast } = useApp();

  return (
    <div className="page-screen">
      <PageHeader title="Help and support" backTo="/profile" />
      <div className="page-body">
        <div className="help-hero">
          <span>
            <CircleHelp size={25} />
          </span>
          <h2>How can we help?</h2>
          <p>Answers about this local payment </p>
        </div>
        <section className="page-section">
          <h2 className="section-heading">Frequently asked questions</h2>
          <div className="faq-list">
            {questions.map(({ question, answer }, index) => (
              <article className="faq-item" key={question}>
                <button
                  aria-expanded={openQuestion === index}
                  onClick={() =>
                    setOpenQuestion(openQuestion === index ? -1 : index)
                  }
                  type="button"
                >
                  {question}
                  <ChevronDown
                    className={openQuestion === index ? "rotate-icon" : ""}
                    size={18}
                  />
                </button>
                {openQuestion === index && <p>{answer}</p>}
              </article>
            ))}
          </div>
        </section>
        <section className="support-options">
          <button
            onClick={() => showToast("Support chat is not connected in this .")}
            type="button"
          >
            <MessageCircle size={20} />
            <span>
              <strong>Chat with support</strong>
              <small>Local response only</small>
            </span>
          </button>
          <button
            onClick={() =>
              showToast("Email support is not connected in this .")
            }
            type="button"
          >
            <Mail size={20} />
            <span>
              <strong>Email us</strong>
              <small>No email will be sent</small>
            </span>
          </button>
        </section>
        <div className="privacy-note">
          <ShieldCheck size={16} /> No real payments or banking services are
          used.
        </div>
      </div>
    </div>
  );
}
