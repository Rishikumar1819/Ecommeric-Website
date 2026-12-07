import { CheckIcon } from "../common/Icons";

export default function CheckoutSteps({ steps, currentStep }) {
  return (
    <ol className="sz-checkout-steps" aria-label="Checkout progress">
      {steps.map((label, index) => {
        const isDone = index < currentStep;
        const isCurrent = index === currentStep;
        return (
          <li
            key={label}
            className={`sz-checkout-step ${isCurrent ? "is-current" : ""} ${isDone ? "is-done" : ""}`}
            aria-current={isCurrent ? "step" : undefined}
          >
            <span className="sz-checkout-step__num" aria-hidden="true">
              {isDone ? <CheckIcon size={14} /> : index + 1}
            </span>
            <span className="sz-checkout-step__label">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
