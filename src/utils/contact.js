export function formatMobileNumber(value) {
  const digits = String(value || "").replace(/\D/g, "");
  const nationalNumber = digits.length === 12 && digits.startsWith("91")
    ? digits.slice(2)
    : digits;

  if (nationalNumber.length === 10) {
    return `+91 ${nationalNumber.slice(0, 5)} ${nationalNumber.slice(5)}`;
  }

  return value ? String(value) : "Contact number unavailable";
}
