import Button from "./Button";

export default function EmptyState({ icon, title, description, actionLabel, actionTo, onAction }) {
  return (
    <div className="sz-empty-state">
      {icon && <div className="sz-empty-state__icon" aria-hidden="true">{icon}</div>}
      <h2 className="sz-empty-state__title">{title}</h2>
      {description && <p className="sz-empty-state__desc">{description}</p>}
      {actionLabel && (
        <Button to={actionTo} onClick={onAction} variant="primary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
