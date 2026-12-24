import { useState } from "react";
import { BadgeIndianRupee, Landmark, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import Modal from "../components/Modal";
import { mockBanks, mockTransactions } from "../data/mockData";
import { formatRupees } from "../utils/paymentSimulator";

export default function Money() {
  const [selectedBank, setSelectedBank] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="page-screen">
      <PageHeader title="Money" backTo="/" />
      <div className="money-hero">
        <div>
          <span className="screen-kicker"> ONLY</span>
          <h2>Manage your money</h2>
          <p>Mock data · no bank connection</p>
        </div>
        <Landmark size={48} strokeWidth={1.4} />
      </div>
      <div className="page-body">
        <section className="page-section">
          <SectionTitle
            action="See all ›"
            onAction={() => navigate("/accounts")}
          >
            Bank accounts
          </SectionTitle>
          <div className="stacked-list">
            {mockBanks.map((bank) => (
              <article className="bank-row" key={bank.name}>
                <span className={`bank-mark bank-${bank.logo.toLowerCase()}`}>
                  {bank.logo}
                </span>
                <span className="bank-row-copy">
                  <strong>
                    {bank.name} {bank.account}
                  </strong>
                  <small>{bank.kind} · Mock data</small>
                </span>
                <button
                  className="text-action"
                  onClick={() => setSelectedBank(bank)}
                  type="button"
                >
                  Check balance
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="page-section">
          <SectionTitle action="View ›" onAction={() => navigate("/accounts")}>
            Credits for you
          </SectionTitle>
          <div className="money-feature-grid">
            <button
              className="money-feature"
              onClick={() => navigate("/offers")}
              type="button"
            >
              <span className="feature-icon">
                <BadgeIndianRupee size={18} />
              </span>
              <strong>Personal loan</strong>
              <small> offer · no application</small>
              <b>Explore</b>
            </button>
            <button
              className="money-feature"
              onClick={() => navigate("/offers")}
              type="button"
            >
              <span className="feature-icon">
                <ShieldCheck size={18} />
              </span>
              <strong>Credit card</strong>
              <small>Sample information only</small>
              <b>Explore</b>
            </button>
          </div>
        </section>

        <section className="page-section">
          <SectionTitle
            action="See all ›"
            onAction={() => navigate("/history")}
          >
            Transaction history
          </SectionTitle>
          <div className="stacked-list">
            {mockTransactions.slice(0, 4).map((transaction) => (
              <article className="transaction-row" key={transaction.id}>
                <span
                  className={`transaction-avatar avatar-color-${transaction.color}`}
                >
                  {transaction.name.charAt(0)}
                </span>
                <span className="transaction-copy">
                  <strong>{transaction.name}</strong>
                  <small>
                    {transaction.date} ·{" "}
                    {transaction.status === "failed" ? "Failed" : "Paid"}
                    {transaction.status === "paid" && transaction.note
                      ? ` · ${transaction.note}`
                      : ""}
                  </small>
                </span>
                <strong className="transaction-amount">
                  {formatRupees(transaction.amount)}
                </strong>
              </article>
            ))}
          </div>
        </section>
      </div>
      <Modal
        onClose={() => setSelectedBank(null)}
        open={Boolean(selectedBank)}
        title="Mock balance"
      >
        {selectedBank && (
          <div className="balance-modal-body">
            <span
              className={`bank-mark bank-${selectedBank.logo.toLowerCase()}`}
            >
              {selectedBank.logo}
            </span>
            <p>
              {selectedBank.name} {selectedBank.account}
            </p>
            <strong>{formatRupees(selectedBank.balance)}</strong>
            <small>
              Sample balance for this frontend . No bank service was contacted.
            </small>
          </div>
        )}
      </Modal>
    </div>
  );
}
