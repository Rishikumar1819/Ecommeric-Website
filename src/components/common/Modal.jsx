import { useEffect, useRef } from "react";
import { CloseIcon } from "./Icons";

export default function Modal({ title, onClose, children, size = "md" }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`sz-modal sz-modal--${size}`}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          dialogRef.current.close();
        }
      }}
    >
      <div className="sz-modal__inner">
        <header className="sz-modal__header">
          <h2 className="sz-modal__title">{title}</h2>
          <button
            type="button"
            className="sz-icon-btn"
            aria-label={`Close ${title}`}
            onClick={() => dialogRef.current?.close()}
          >
            <CloseIcon size={18} />
          </button>
        </header>
        <div className="sz-modal__body">{children}</div>
      </div>
    </dialog>
  );
}
