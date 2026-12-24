import { useState } from "react";
import {
  ChevronRight,
  CircleHelp,
  CreditCard,
  Globe,
  HeartHandshake,
  Landmark,
  QrCode,
  Settings as SettingsIcon,
  Shield,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Avatar from "../components/Avatar";
import PageHeader from "../components/PageHeader";
import Modal from "../components/Modal";
import { useApp } from "../hooks/useApp";

const profileLinks = [
  {
    title: "Payment methods",
    description: "Manage sample bank accounts",
    Icon: CreditCard,
    path: "/accounts",
  },
  {
    title: "Your QR code",
    description: "A display-only  QR panel",
    Icon: QrCode,
    action: "qr",
  },
  {
    title: "UPI Circle",
    description: "Local  information",
    Icon: HeartHandshake,
    action: "info",
  },
  { title: "Settings", Icon: SettingsIcon, path: "/settings" },
  { title: "Help and support", Icon: CircleHelp, path: "/help" },
  {
    title: "Language",
    description: "English",
    Icon: Globe,
    action: "language",
  },
];

export default function Profile() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [dialog, setDialog] = useState("");

  function openLink(item) {
    if (item.path) navigate(item.path);
    else setDialog(item.action);
  }

  return (
    <div className="page-screen profile-screen">
      <PageHeader title="You" backTo="/" />
      <div className="profile-hero">
        <div className="profile-details">
          <Avatar
            contact={{
              name: "Alex Mercer",
              avatar: "/assets/profile-avatar.png",
            }}
            size="profile"
          />
          <div>
            <h2>Ansh Prajapati</h2>
            <span className="profile-upi">anshprajapati074@okicici</span>
            <span className="profile-phone">
              8849856562 <i>✓ UPI number</i>
            </span>
          </div>
        </div>
        <div className="profile-reward-pills">
          <button onClick={() => navigate("/rewards")} type="button">
            <span>♜</span>
            <strong>₹400</strong> Rewards earned
          </button>
          <button onClick={() => navigate("/offers")} type="button">
            <span>♧</span>
            <strong>get ₹200</strong> Rewards earned
          </button>
        </div>
      </div>
      <div className="page-body profile-body">
        <button
          className="profile-section-link"
          onClick={() => navigate("/accounts")}
          type="button"
        >
          <strong>Set up payment methods</strong>
          <small>2 of 3 ready</small>
          <ChevronRight size={18} />
        </button>
        <div className="profile-payment-options">
          <button onClick={() => navigate("/accounts")} type="button">
            <Landmark size={22} />
            <strong>Bank account</strong>
            <small>1 accounts</small>
          </button>
          <button
            onClick={() => showToast("Card setup is unavailable in this .")}
            type="button"
          >
            <CreditCard size={22} />
            <strong>RuPay credit card</strong>
            <small>Pay with UPI</small>
          </button>
          <button
            onClick={() => showToast("UPI Lite · ₹200 mock balance")}
            type="button"
          >
            <Shield size={22} />
            <strong>UPI Lite</strong>
            <small>Pay PIN-free</small>
          </button>
        </div>
        <div className="profile-link-list">
          {profileLinks.map(({ title, description, Icon, ...item }) => (
            <button
              className="profile-link"
              key={title}
              onClick={() => openLink({ ...item, title })}
              type="button"
            >
              <Icon size={20} />
              <span>
                <strong>{title}</strong>
                {description && <small>{description}</small>}
              </span>
              <ChevronRight size={17} />
            </button>
          ))}
          <button
            className="profile-link"
            onClick={() => navigate("/notifications")}
            type="button"
          >
            <UserRound size={20} />
            <span>
              <strong>Notifications</strong>
              <small> alerts and updates</small>
            </span>
            <ChevronRight size={17} />
          </button>
        </div>
        <div className="home--footnote">
          <span className="-dot" /> profile · sample identity only
        </div>
      </div>
      <Modal
        onClose={() => setDialog("")}
        open={Boolean(dialog)}
        title={
          dialog === "qr"
            ? "Your  QR code"
            : dialog === "language"
              ? "Language"
              : "UPI Circle"
        }
      >
        {dialog === "qr" ? (
          <div className="-qr-content">
            <div className="-qr-pattern" aria-hidden="true">
              {Array.from({ length: 64 }, (_, index) => (
                <i
                  key={index}
                  className={(index * 7 + (index % 5)) % 3 ? "filled" : ""}
                />
              ))}
            </div>
            <strong>anshprajapati074@okicici</strong>
            <small>
              This decorative QR is not scannable and cannot receive payments.
            </small>
          </div>
        ) : (
          <div className="activity-modal">
            <strong>{dialog === "language" ? "English" : "UPI Circle"}</strong>
            <p>
              {dialog === "language"
                ? "Only English is enabled in this frontend ."
                : "This feature is shown as local sample content only."}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
