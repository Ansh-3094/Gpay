import { useCallback, useEffect, useRef, useState } from "react";
import { AppContext } from "./contextValue";
import { useTheme } from "../hooks/useTheme";
import { simulatePayment } from "../utils/paymentSimulator";

export function AppProvider({ children }) {
  const { theme, toggleTheme } = useTheme();
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);
  const [transactions, setTransactions] = useState([]);
  const [lastPayment, setLastPayment] = useState(null);
  const [processing, setProcessing] = useState(false);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    if (message) {
      toastTimer.current = window.setTimeout(() => setToast(""), 2600);
    }
  }, []);

  const submitPayment = useCallback(async (attempt, navigate) => {
    const safeAttempt = {
      ...attempt,
      recipientName: attempt.recipientName?.trim() || "",
      recipientId: attempt.recipientId?.trim() || "",
      amount: Number(attempt.amount) || 0,
    };

    setProcessing(true);
    await new Promise((resolve) => window.setTimeout(resolve, 750));
    const result = simulatePayment(safeAttempt);
    const payment = { ...safeAttempt, ...result };

    setLastPayment(payment);
    setTransactions((current) => [payment, ...current]);
    setProcessing(false);
    navigate("/payment/error", { replace: true });
    return payment;
  }, []);

  const retryPayment = useCallback(
    (navigate) => {
      if (!lastPayment) {
        navigate("/", { replace: true });
        return Promise.resolve(null);
      }

      return submitPayment(lastPayment, navigate);
    },
    [lastPayment, submitPayment],
  );

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        toast,
        showToast,
        transactions,
        lastPayment,
        processing,
        submitPayment,
        retryPayment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
