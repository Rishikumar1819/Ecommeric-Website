export default function LoadingSpinner({ label = "Loading...", size = "md" }) {
  return (
    <div className={`sz-spinner-wrap sz-spinner-wrap--${size}`} role="status" aria-live="polite">
      <span className="sz-spinner" aria-hidden="true" />
      <span className="sz-spinner__label">{label}</span>
    </div>
  );
}
