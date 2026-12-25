import clsx from "clsx";
import React, { useId, type ReactElement, type ReactNode } from "react";

// A small themed tooltip shown on hover and keyboard focus. The child should be
// focusable (a link, a button, or an element with tabIndex={0}).
const Tooltip = ({
  content,
  children,
  className,
}: {
  content: ReactNode;
  children: ReactElement;
  className?: string;
}): React.ReactElement => {
  const id = useId();

  return (
    <span className={clsx("omp-tooltip", className)}>
      {React.cloneElement(children, { "aria-describedby": id })}
      <span role="tooltip" id={id} className="omp-tooltip-bubble">
        {content}
      </span>
    </span>
  );
};

export default Tooltip;
