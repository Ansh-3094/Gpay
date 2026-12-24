import { Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useApp } from "../hooks/useApp";

const rewards = [
  {
    image: "/assets/reward-card.png",
    label: "New",
    title: "Cashback up to ₹100",
    details: "A sample reward card ·  only",
  },
  {
    image: "/assets/reward-card-alt.png",
    label: "14h left",
    title: "₹50 reward",
    details: "Sample offer for your  profile",
  },
  {
    image: "/assets/reward-card.png",
    label: "New",
    title: "Rewards for you",
    details: "Redeem locally to view a  message",
  },
  {
    image: "/assets/reward-card-alt.png",
    label: "New",
    title: "Bonus cashback",
    details: "Not redeemable outside this simulator",
  },
];

export default function Rewards() {
  const { showToast } = useApp();
  const navigate = useNavigate();

  return (
    <div className="page-screen">
      <PageHeader title="Rewards" backTo="/" />
      <div className="reward-hero">
        <span className="screen-kicker">YOUR REWARDS</span>
        <h2>
          ₹120.90 <small>total rewards</small>
        </h2>
        <div className="reward-score-row">
          <span>✓</span>
          <span>✓</span>
          <b>78</b>
          <b>78</b>
          <b>81</b>
          <b>82</b>
          <b>83</b>
        </div>
      </div>
      <div className="page-body">
        <button
          className="offer-feature-card"
          onClick={() => navigate("/offers")}
        >
          <img alt="" src="/assets/offer-banner.png" />
          <span>
            <small>Goibibo · offer</small>
            <strong>Get 15% off</strong>
            <small>Sample offer · not redeemable</small>
          </span>
        </button>
        <div className="section-title-row rewards-title">
          <h2>Your rewards</h2>
          <Sparkles size={18} />
        </div>
        <div className="rewards-card-grid">
          {rewards.map((reward, index) => (
            <button
              className="reward-card"
              key={`${reward.title}-${index}`}
              onClick={() => showToast("Reward opened ·  simulation only.")}
              type="button"
            >
              <img alt="" src={reward.image} />
              <span className="reward-status">{reward.label}</span>
              <span className="reward-caption">
                <strong>{reward.title}</strong>
                <small>{reward.details}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="-inline-note">
          <span className="-dot" /> Reward values are fictional data
        </div>
      </div>
    </div>
  );
}
