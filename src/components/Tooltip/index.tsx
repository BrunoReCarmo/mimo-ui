import { TooltipProps } from "./props";
import styles from "./styles.module.scss";
import { memo, PropsWithChildren, useRef, useState } from "react";

export const Tooltip = memo(function Tooltip({
  text,
  position = "top",
  children,
  variant = "solid",
}: PropsWithChildren<TooltipProps>) {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const customRef = useRef<HTMLDivElement>(null);

  function handleMouseEvent() {
    setIsVisible(isVisible => !isVisible);
  }

  return (
    <div className={styles.tooltip} ref={customRef} onMouseEnter={handleMouseEvent} onMouseLeave={handleMouseEvent}>
      <div
        className={`${styles.tooltip__text} ${
          styles[`tooltip__text--${position}`]
        } ${styles[`tooltip__text--${variant}`]}`}
        style={{
          display: isVisible ? "block" : "none",
        }}
      >
        {text}
      </div>
      <div className={styles.tooltip__children}>{children}</div>
    </div>
  );
});
