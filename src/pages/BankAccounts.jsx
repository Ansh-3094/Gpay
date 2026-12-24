import { useState } from "react";
import { ArrowRight, Landmark, Plus, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Modal from "../components/Modal";
import { useApp } from "../hooks/useApp";
import { mockBanks } from "../data/mockData";
import { formatRupees } from "../utils/paymentSimulator";

export default function BankAccounts() {
  const [selectedBank, setSelectedBank] = useState(null);
  const { showToast } = useApp();
  const navigate = useNavigate();

  return (
    <div className="page-screen">
      <PageHeader title="Bank accounts" backTo="/profile" />
      <div className="page-body">
        <div className="screen-intro">
          <span className="screen-kicker">MOCK DATA</span>
          <h2>Payment methods</h2>
          <p>Sample accounts are shown for UI nstration only.</p>
        </div>
        <div className="account-list">
          {mockBanks.map((bank) => (
            <article className="account-card" key={bank.name}>
              <div className="account-card-head">
                <span className={`bank-mark bank-${bank.logo.toLowerCase()}`}>
                  {bank.logo}
                </span>
                <span>
                  <strong>{bank.name}</strong>
                  <small>{bank.kind}</small>
                </span>
                <span className="linked-check">
                  <ShieldCheck size={17} /> Linked
                </span>
              </div>
              <div className="account-number">
                Account number <strong>{bank.account}</strong>
              </div>
              <div className="account-actions">
                <button onClick={() => setSelectedBank(bank)} type="button">
                  <Landmark size={16} /> Check balance
                </button>
                <button
                  onClick={() =>
                    showToast("This  does not connect or unlink bank accounts.")
                  }
                  type="button"
                >
                  <ArrowRight size={16} /> Details
                </button>
              </div>
            </article>
          ))}
        </div>
        <button
          className="outline-button w-full add-account-button"
          onClick={() =>
            showToast("Bank account linking is disabled in this .")
          }
          type="button"
        >
          <Plus size={18} /> Add bank account
        </button>
        <button
          className="primary-button w-full add-account-button"
          onClick={() => navigate("/pay?type=bank")}
          type="button"
        >
          <ArrowRight size={17} /> Start a bank transfer
        </button>
        <p className="privacy-note">
          <ShieldCheck size={16} /> No account details are collected or sent
          anywhere.
        </p>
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
            <small>Sample balance · local data only</small>
          </div>
        )}
      </Modal>
    </div>
  );
}
