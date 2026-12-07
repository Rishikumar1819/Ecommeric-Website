import { useToast } from "../../context/ToastContext";
import { AlertIcon, CheckIcon, CloseIcon } from "./Icons";

export default function Toast() {
  const { toast, dismissToast } = useToast();
  if (!toast) return null;

  const isError = toast.variant === "error" || toast.variant === "warning";

  return (
    <div
      className={`sz-toast sz-toast--${toast.variant}`}
      role={isError ? "alert" : "status"}
      aria-live="polite"
    >
      <span className="sz-toast__icon" aria-hidden="true">
        {isError ? <AlertIcon size={18} /> : <CheckIcon size={18} />}
      </span>
      <span className="sz-toast__msg">{toast.message}</span>
      <button
        type="button"
        className="sz-toast__close"
        onClick={dismissToast}
        aria-label="Dismiss notification"
      >
        <CloseIcon size={15} />
      </button>
    </div>
  );
}
