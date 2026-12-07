import { useId } from "react";

export default function Input({
  label,
  hint,
  error,
  id,
  className = "",
  rightElement,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`sz-field ${error ? "sz-field--error" : ""} ${className}`.trim()}>
      {label && (
        <label htmlFor={inputId} className="sz-field__label">
          {label}
          {props.required && <span className="sz-field__req" aria-hidden="true"> *</span>}
        </label>
      )}
      <div className="sz-field__control">
        <input
          id={inputId}
          className="sz-input"
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          {...props}
        />
        {rightElement && <div className="sz-field__right">{rightElement}</div>}
      </div>
      {hint && !error && (
        <p id={hintId} className="sz-field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="sz-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
