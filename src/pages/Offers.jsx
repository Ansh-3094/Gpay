import { ArrowUpRight, Gift, TicketPercent } from "lucide-react";
import { useApp } from "../hooks/useApp";
import PageHeader from "../components/PageHeader";
import { mockOffers } from "../data/mockData";

export default function Offers() {
  const { showToast } = useApp();

  return (
    <div className="page-screen">
      <PageHeader title="Offers" backTo="/" />
      <div className="offers-hero">
        <span>
          <TicketPercent size={27} />
        </span>
        <h2>Offers for you</h2>
        <p>Explore local sample promotions and rewards.</p>
      </div>
      <div className="page-body offer-list">
        {mockOffers.map((offer, index) => (
          <article
            className={`offer-card offer-tone-${offer.tone}`}
            key={offer.brand}
          >
            <div className="offer-card-visual">
              {index === 0 ? (
                <img alt="" src="/assets/offer-banner.png" />
              ) : (
                <Gift size={36} />
              )}
            </div>
            <div className="offer-card-copy">
              <span className="offer-brand">{offer.brand} · </span>
              <h3>{offer.title}</h3>
              <p>{offer.details}</p>
              <button
                onClick={() =>
                  showToast(`${offer.brand} offer opened ·  only.`)
                }
                type="button"
              >
                View offer <ArrowUpRight size={15} />
              </button>
            </div>
          </article>
        ))}
        <p className="privacy-note">
          <span className="-dot" /> Sample offers are local and have no cash
          value.
        </p>
      </div>
    </div>
  );
}
