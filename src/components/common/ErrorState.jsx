import Button from "./Button";
import { AlertIcon, RefreshIcon } from "./Icons";

export default function ErrorState({
  title = "Something went wrong",
  message = "We could not load this section right now.",
  onRetry,
}) {
  return (
    <div className="sz-error-state" role="alert">
      <div className="sz-error-state__icon" aria-hidden="true">
        <AlertIcon size={28} />
      </div>
      <h2 className="sz-error-state__title">{title}</h2>
      <p className="sz-error-state__msg">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="secondary">
          <RefreshIcon size={16} /> Try again
        </Button>
      )}
    </div>
  );
}
