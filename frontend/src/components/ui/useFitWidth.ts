import {useEffect, useRef, useState, type CSSProperties, type RefObject} from "react";

export function useFitWidth<T extends HTMLElement>(): {
  ref: RefObject<T | null>;
  style: CSSProperties | undefined;
} {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") {
      return undefined;
    }

    const observer = new ResizeObserver(([entry]) => {
      const next = entry.contentRect.width;
      setWidth((previous) =>
        previous !== null && Math.abs(previous - next) < 0.01 ? previous : next,
      );
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    style:
      width === null ? undefined : ({ "--fit-width": `${width}px` } as CSSProperties),
  };
}
