import { translate } from "@docusaurus/Translate";
import clsx from "clsx";
import React, { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";

// The site's dialog: a dimmed overlay with a card that scales in. Escape, the close
// button and a click outside all close it, and focus returns to where it was.
// It renders into <body>, since an animated parent (like .omp-enter) would otherwise
// trap the fixed overlay inside itself.
const Modal = ({
  title,
  icon,
  onClose,
  children,
  className,
}: {
  title: ReactNode;
  icon?: ReactNode;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}): React.ReactElement => {
  const titleId = useId();
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
      // Keep Tab inside the dialog, since the page behind it is covered.
      if (e.key === "Tab" && box.current) {
        const focusable = box.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === box.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !box.current.contains(active))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, []);

  return createPortal(
    <div className="omp-modal" onClick={onClose}>
      <div
        ref={box}
        className={clsx("omp-modal-box", className)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="omp-modal-head">
          <h2 id={titleId}>
            {icon && <span className="omp-modal-icon">{icon}</span>}
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="omp-modal-close"
            aria-label={translate({
              id: "modal.close",
              message: "Close",
              description: "Accessible label for the close button of a dialog",
            })}
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
