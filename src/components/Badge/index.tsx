import { BadgeProps } from "./props";
import { useRouter } from "next/router";
import styles from "./styles.module.scss";
import { memo, PropsWithChildren } from "react";

export const Badge = memo(function Badge({ customColor, children, to, variant = "solid", size = "md" }: PropsWithChildren<BadgeProps>) {
   const router = useRouter();

   function handleClick() {
    if (!!to) {
      router.push(to);
    }
    return;
   }

  return (
    <div className={`${styles.badge} ${styles[`badge--${variant}`]} ${styles[`badge--${size}`]}`} style={{ backgroundColor: customColor }} onClick={handleClick}>
      {children}
    </div>
  );
});