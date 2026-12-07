import { Link } from "react-router-dom";
import { ChevronRightIcon } from "./Icons";

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="sz-breadcrumb" aria-label="Breadcrumb">
      <ol>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label}>
              {idx > 0 && <ChevronRightIcon size={14} className="sz-breadcrumb__sep" />}
              {isLast || !item.to ? (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              ) : (
                <Link to={item.to}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
