import { useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import PaymentForm from "../components/PaymentForm";

export default function SendMoney() {
  const [searchParams] = useSearchParams();
  const recipient = searchParams.get("recipient") || "";
  const name = searchParams.get("name") || "";
  const type = searchParams.get("type") || "upi";
  const query = searchParams.get("query") || "";
  const title = type === "bank" ? "Bank transfer" : "Pay anyone";

  return (
    <div className="page-screen">
      <PageHeader title={title} backTo="/" />
      <div className="page-body">
        <div className="screen-intro">
          <span className="screen-kicker"> PAYMENT</span>
          <h2>{type === "bank" ? "Transfer to a bank" : "Send money"}</h2>
          <p>
            {type === "bank"
              ? "Enter a sample beneficiary reference. No bank details are collected."
              : "Choose a person or enter a UPI ID or mobile number."}
          </p>
        </div>
        <PaymentForm
          initialName={name}
          initialRecipient={recipient}
          initialType={type}
          initialQuery={query}
        />
      </div>
    </div>
  );
}
