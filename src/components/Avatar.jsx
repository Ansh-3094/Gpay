export default function Avatar({ contact, size = "medium" }) {
  const label = contact?.name || " profile";
  const initial = contact?.initials || label.charAt(0).toUpperCase();

  if (contact?.avatar) {
    return (
      <img alt="" className={`avatar avatar-${size}`} src={contact.avatar} />
    );
  }

  return (
    <span
      aria-label={label}
      className={`avatar avatar-${size} avatar-color-${contact?.color || "blue"}`}
      role="img"
    >
      {contact?.self ? <span className="self-avatar-mark">↗</span> : initial}
    </span>
  );
}
