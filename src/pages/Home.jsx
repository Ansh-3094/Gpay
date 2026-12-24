import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Bolt,
  ChevronRight,
  CreditCard,
  Gift,
  IndianRupee,
  Landmark,
  Lightbulb,
  Phone,
  QrCode,
  ReceiptText,
  Smartphone,
  Tv,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import ContactList from "../components/ContactList";
import SectionTitle from "../components/SectionTitle";
import { billCategories } from "../data/mockData";
import { useApp } from "../hooks/useApp";

const shortcuts = [
  { label: "Scan any QR code", Icon: QrCode, path: "/scan" },
  { label: "Pay anyone", Icon: IndianRupee, path: "/pay" },
  { label: "Bank transfer", Icon: Landmark, path: "/pay?type=bank" },
  { label: "Mobile recharge", Icon: Smartphone, path: "/recharge" },
];

const services = [
  {
    name: "HBO",
    src: "/assets/hbo.svg",
    path: "/bills?category=Subscriptions",
  },
  { name: "Jio", src: "/assets/jio.svg", path: "/recharge" },
  {
    name: "Netflix",
    src: "/assets/netflix.svg",
    path: "/bills?category=Subscriptions",
  },
  {
    name: "Amazon",
    initials: "a",
    tone: "amazon",
    path: "/bills?category=Subscriptions",
  },
];

const categoryIcons = {
  phone: Phone,
  bulb: Lightbulb,
  tv: Tv,
  card: CreditCard,
  car: Bolt,
  play: ArrowRight,
  flame: Bolt,
  wifi: ReceiptText,
};

function ShortcutGrid({ onSelect }) {
  return (
    <div className="shortcut-grid">
      {shortcuts.map(({ label, Icon, path }) => (
        <button
          className="shortcut-item"
          key={label}
          onClick={() => onSelect(path)}
          type="button"
        >
          <span className="shortcut-icon">
            <Icon size={22} strokeWidth={2.2} />
          </span>
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { theme, showToast } = useApp();

  function payContact(contact) {
    if (!contact) {
      navigate("/pay");
      return;
    }

    navigate(
      `/contact?recipient=${encodeURIComponent(contact.upi)}&name=${encodeURIComponent(contact.name)}`,
    );
  }

  return (
    <div className="home-page">
      <AppHeader />

      <section
        className={`home-hero ${theme === "dark" ? "home-hero-dark" : "home-hero-light"}`}
      >
        <div className="hero-copy">
          <h1>Flat ₹1,000 for you!</h1>
          <p>Get cashback on loan disbursement</p>
          <button
            className="hero-link"
            onClick={() => navigate("/offers")}
            type="button"
          >
            Claim now{" "}
            <span>
              <ArrowRight size={16} />
            </span>
          </button>
        </div>
        {theme === "dark" && (
          <img alt="" className="hero-art" src="/assets/hero-dark.png" />
        )}
        {theme === "light" && (
          <div aria-hidden="true" className="hero-light-art">
            <span className="hero-coin">₹</span>
            <span className="hero-money-bag">₹</span>
            <span className="hero-phone">
              <i />
              <b>
                <Landmark size={17} />
              </b>
              <em />
            </span>
            <span className="hero-hand" />
          </div>
        )}
      </section>

      <div className="home-content">
        <ShortcutGrid onSelect={navigate} />

        <div className="quick-pill-row">
          <button
            className="quick-pill"
            onClick={() => navigate("/money")}
            type="button"
          >
            <span className="quick-pill-icon tap-icon">
              <Landmark size={18} />
            </span>
            <span>
              <small>Bank balance</small>
              <strong>Check</strong>
            </span>
          </button>
          <button
            className="quick-pill"
            onClick={() => navigate("/history")}
            type="button"
          >
            <span className="quick-pill-icon history-icon">
              <ReceiptText size={18} />
            </span>
            <span>
              <small>Transactions</small>
              <strong>See all</strong>
            </span>
          </button>
          <button
            className="quick-pill"
            onClick={() => showToast("UPI Lite · ₹200 mock balance")}
            type="button"
          >
            <span className="quick-pill-icon rocket-icon">
              <Bolt size={17} />
            </span>
            <span>
              <small>UPI Lite</small>
              <strong>Add money</strong>
            </span>
          </button>
        </div>

        <section className="home-section people-section">
          <SectionTitle action="See all" onAction={() => navigate("/pay")}>
            Send money
          </SectionTitle>
          <ContactList compact onSelect={payContact} />
        </section>

        <section className="home-section">
          <SectionTitle action="Manage ›" onAction={() => navigate("/bills")}>
            Bills &amp; recharges
          </SectionTitle>
          <div className="merchant-grid">
            {services.map((service) => (
              <button
                className="merchant-item"
                key={service.name}
                onClick={() => navigate(service.path)}
                type="button"
              >
                {service.src ? (
                  <span className="merchant-logo">
                    <img alt="" src={service.src} />
                  </span>
                ) : (
                  <span className={`merchant-logo merchant-${service.tone}`}>
                    {service.initials}
                  </span>
                )}
                <span>{service.name}</span>
              </button>
            ))}
          </div>
          <div className="bill-categories">
            {billCategories.slice(0, 4).map(({ title, icon, path }) => {
              const Icon = categoryIcons[icon];
              return (
                <button
                  className="bill-category"
                  key={title}
                  onClick={() => navigate(path)}
                  type="button"
                >
                  <span>
                    <Icon size={19} />
                  </span>
                  <small>{title}</small>
                </button>
              );
            })}
          </div>
        </section>

        <section className="home-section">
          <SectionTitle action="Explore ›" onAction={() => navigate("/bills")}>
            Businesses
          </SectionTitle>
          <div className="business-row">
            {["ZOMATO", "S", "F", "More"].map((business, index) => (
              <button
                className="business-item"
                key={business}
                onClick={() => navigate("/bills")}
                type="button"
              >
                <span className={`business-logo business-logo-${index}`}>
                  {business === "More" ? <ChevronRight size={20} /> : business}
                </span>
                <small>{["Zomato", "Swiggy", "Flipkart", "More"][index]}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="home-section">
          <SectionTitle action="See all ›" onAction={() => navigate("/offers")}>
            Gift cards &amp; more
          </SectionTitle>
          <div className="feature-card-grid">
            <button
              className="feature-card"
              onClick={() => navigate("/offers")}
              type="button"
            >
              <span className="feature-icon">
                <CreditCard size={18} />
              </span>
              <strong>Subscriptions</strong>
              <small>Buy plans from leading OTT platforms</small>
              <span className="mini-brand-row">
                <b>●</b>
                <b>●</b>
                <b>●</b>
              </span>
            </button>
            <button
              className="feature-card"
              onClick={() => navigate("/offers")}
              type="button"
            >
              <span className="feature-icon">
                <Gift size={18} />
              </span>
              <strong>Gift cards</strong>
              <small>Get 30% cashback on HBO</small>
              <span className="mini-brand-row">
                <b>◉</b>
              </span>
            </button>
          </div>
        </section>

        <section className="home-section offers-section">
          <SectionTitle
            action="See all ›"
            onAction={() => navigate("/rewards")}
          >
            Offers &amp; rewards
          </SectionTitle>
          <div className="rewards-shortcuts">
            {[
              {
                label: "Rewards",
                src: "/assets/reward-icon.png",
                path: "/rewards",
              },
              {
                label: "Offers",
                src: "/assets/offer-icon.png",
                path: "/offers",
              },
              {
                label: "Referrals",
                src: "/assets/referral-icon.png",
                path: "/offers",
              },
            ].map(({ label, src, path }) => (
              <button
                className="reward-shortcut"
                key={label}
                onClick={() => navigate(path)}
                type="button"
              >
                <span>
                  <img alt="" src={src} />
                </span>
                <small>{label}</small>
              </button>
            ))}
          </div>
          <button
            className="invite-banner"
            onClick={() => showToast("Invite link copied —  only.")}
            type="button"
          >
            <span>
              <strong>New welcome back offer</strong>
              <small>
                Earn ₹50 when you welcome friends back to Google Pay
              </small>
              <b>
                Invite &amp; earn <ArrowUpRight size={13} />
              </b>
            </span>
            <Gift size={34} />
          </button>
        </section>

        <section className="home-section">
          <SectionTitle action="View ›" onAction={() => navigate("/accounts")}>
            Manage your money
          </SectionTitle>
          <div className="money-feature-grid">
            <button
              className="money-feature"
              onClick={() => navigate("/accounts")}
              type="button"
            >
              <span className="feature-icon">
                <Landmark size={18} />
              </span>
              <strong>s</strong>
              <small>1 accounts linked</small>
              <b>Manage now</b>
            </button>
            <button
              className="money-feature"
              onClick={() => navigate("/money")}
              type="button"
            >
              <span className="feature-icon">
                <Wallet size={18} />
              </span>
              <strong>Check balance</strong>
              <small>Mock account balance</small>
              <b>View balance</b>
            </button>
          </div>
        </section>

        <section className="home-section utility-links">
          <button onClick={() => navigate("/history")} type="button">
            <ReceiptText size={18} />
            <span>See transaction history</span>
            <ChevronRight size={18} />
          </button>
          <button onClick={() => navigate("/money")} type="button">
            <Banknote size={18} />
            <span>Check bank balance</span>
            <ChevronRight size={18} />
          </button>
          <button onClick={() => navigate("/profile")} type="button">
            <QrCode size={18} />
            <span>Your UPI ID · anshprajapati074@okicici</span>
            <ChevronRight size={18} />
          </button>
        </section>

        <div className="home--footnote">
          <span className="-dot" /> simulation · Not a real payment app
        </div>
      </div>
      <button
        className="scan-floating"
        onClick={() => navigate("/scan")}
        type="button"
      >
        <QrCode size={21} />
        <span>Scan QR</span>
      </button>
    </div>
  );
}
