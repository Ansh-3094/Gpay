import { ArrowUpRight, ChevronDown } from "lucide-react";
import Avatar from "./Avatar";
import { contacts } from "../data/mockData";
import { formatMobileNumber } from "../utils/contact";

export default function ContactList({ onSelect, compact = false }) {
  const visibleContacts = compact ? contacts.slice(0, 7) : contacts;

  return (
    <div className={compact ? "contact-strip" : "contact-list"}>
      {visibleContacts.map((contact) => (
        <button
          className={compact ? "contact-chip" : "contact-row"}
          key={contact.upi}
          onClick={() => onSelect(contact)}
          type="button"
        >
          <Avatar contact={contact} size={compact ? "large" : "medium"} />
          <span className="contact-name">{contact.name}</span>
          {!compact && (
            <span className="contact-detail">
              {contact.self
                ? "Transfer between your accounts"
                : formatMobileNumber(contact.mobile)}
            </span>
          )}
          {compact && (
            <ArrowUpRight
              aria-hidden="true"
              className="contact-arrow"
              size={14}
            />
          )}
        </button>
      ))}
      {compact && (
        <button
          className="contact-chip contact-more"
          onClick={() => onSelect(null)}
          type="button"
        >
          <span className="avatar avatar-large avatar-more">
            <ChevronDown size={20} />
          </span>
          <span className="contact-name">More</span>
        </button>
      )}
    </div>
  );
}
