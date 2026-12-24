import { CheckCheck, Gift, ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useApp } from "../hooks/useApp";
import { mockNotifications } from "../data/mockData";

export default function Notifications() {
  const navigate = useNavigate();
  const { transactions, showToast } = useApp();
  const items = [
    ...transactions.slice(0, 2).map((transaction) => ({
      title: "Payment attempt failed ()",
      description: `${transaction.recipientName || transaction.recipientId} · ${transaction.reference}`,
      date: new Date(transaction.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
      icon: ShieldAlert,
      unread: true,
    })),
    ...mockNotifications,
  ];

  return (
    <div className="page-screen">
      <PageHeader title="Notifications" backTo="/" />
      <div className="page-body">
        <div className="notification-topline">
          <p>Updates for your experience</p>
          <button
            className="text-action"
            onClick={() => showToast("All notifications marked as read.")}
            type="button"
          >
            <CheckCheck size={15} /> Mark all read
          </button>
        </div>
        <div className="notification-list">
          {items.map((item, index) => {
            const Icon = item.icon || Gift;
            return (
              <button
                className={`notification-item${item.unread ? " unread" : ""}`}
                key={`${item.title}-${index}`}
                onClick={() =>
                  item.title.includes("rewards")
                    ? navigate("/rewards")
                    : showToast("This is a local  notification.")
                }
                type="button"
              >
                <span className="notification-icon">
                  <Icon size={18} />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                  <small>{item.date}</small>
                </span>
                {item.unread && <i className="unread-dot" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
