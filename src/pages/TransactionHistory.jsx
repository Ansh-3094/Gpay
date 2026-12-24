import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CircleAlert,
  CircleCheck,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Modal from "../components/Modal";
import { useApp } from "../hooks/useApp";
import { mockTransactions } from "../data/mockData";
import { formatRupees } from "../utils/paymentSimulator";

export default function TransactionHistory() {
  const { transactions } = useApp();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const rows = useMemo(
    () => [
      ...transactions.map((item) => ({
        ...item,
        isAttempt: true,
        name: item.recipientName || item.recipientId || item.recipient,
        date: new Date(item.createdAt).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
        }),
      })),
      ...mockTransactions.map((item) => ({
        ...item,
        isAttempt: false,
      })),
    ],
    [transactions],
  );
  const visibleRows =
    filter === "failed"
      ? rows.filter((item) => item.status === "failed")
      : rows;

  return (
    <div className="page-screen">
      <PageHeader title="Transaction history" backTo="/money" />
      <div className="page-body">
        <div className="history--banner">
          <CircleAlert size={18} />
          <span>
            All activity shown here is local data, not a financial record.
          </span>
        </div>
        <div
          className="filter-tabs"
          role="tablist"
          aria-label="History filters"
        >
          {[
            { id: "all", label: "All activity" },
            { id: "failed", label: "Failed attempts" },
          ].map((item) => (
            <button
              aria-selected={filter === item.id}
              className={
                filter === item.id ? "filter-tab is-active" : "filter-tab"
              }
              key={item.id}
              onClick={() => setFilter(item.id)}
              role="tab"
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="history-list">
          {visibleRows.map((item) => (
            <button
              className="history-item"
              key={item.id}
              onClick={() => setSelected(item)}
              type="button"
            >
              <span
                className={`history-icon${item.status === "failed" ? " history-failed" : ""}`}
              >
                {item.status === "failed" ? (
                  <CircleAlert size={18} />
                ) : item.status === "paid" ? (
                  <CircleCheck size={18} />
                ) : item.isAttempt ? (
                  <ArrowUpRight size={18} />
                ) : (
                  <ArrowDownLeft size={18} />
                )}
              </span>
              <span className="history-copy">
                <strong>{item.name}</strong>
                <small>
                  {item.isAttempt
                    ? "Failed · simulation"
                    : item.status === "failed"
                      ? "Failed · Payment declined"
                      : item.status === "paid"
                        ? `Paid${item.note ? ` · ${item.note}` : ""}`
                        : item.note}
                </small>
                <small>{item.date}</small>
              </span>
              <span className="history-amount">
                {formatRupees(item.amount)}
              </span>
            </button>
          ))}
          {visibleRows.length === 0 && (
            <p className="empty-state">
              No payment attempts yet. All future attempts will appear here as
              failed records.
            </p>
          )}
        </div>
      </div>
      <Modal
        onClose={() => setSelected(null)}
        open={Boolean(selected)}
        title=" activity details"
      >
        {selected && (
          <div className="activity-modal">
            <strong>{selected.name}</strong>
            <span>{formatRupees(selected.amount)}</span>
            <p>
              {selected.isAttempt
                ? "Failed · Simulated bank server unavailable"
                : selected.status === "failed"
                  ? `Failed · ${selected.note}`
                  : selected.status === "paid"
                    ? `Paid${selected.note ? ` · ${selected.note}` : ""} · Sample activity, not a real transaction`
                    : "Sample activity · not a real transaction"}
            </p>
            <small>Reference: {selected.reference || selected.id}</small>
          </div>
        )}
      </Modal>
    </div>
  );
}
