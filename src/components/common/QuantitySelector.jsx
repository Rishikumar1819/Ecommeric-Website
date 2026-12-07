import { APP_CONFIG } from "../../constants/config";
import { MinusIcon, PlusIcon } from "./Icons";

export default function QuantitySelector({
  value,
  onDecrease,
  onIncrease,
  min = 1,
  max = APP_CONFIG.maxCartQuantity,
  itemName = "item",
}) {
  return (
    <div className="sz-qty" role="group" aria-label={`Quantity for ${itemName}`}>
      <button
        type="button"
        className="sz-qty__btn"
        aria-label={`Decrease quantity of ${itemName}`}
        disabled={value <= min}
        onClick={onDecrease}
      >
        <MinusIcon size={15} />
      </button>
      <output className="sz-qty__value" aria-label="Selected quantity">
        {value}
      </output>
      <button
        type="button"
        className="sz-qty__btn"
        aria-label={`Increase quantity of ${itemName}`}
        disabled={value >= max}
        onClick={onIncrease}
      >
        <PlusIcon size={15} />
      </button>
    </div>
  );
}
