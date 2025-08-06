import { Image } from "../Image";
import { CardProps } from "./props";
import { useRouter } from "next/router";
import styles from "./styles.module.scss";
import React, { memo, useEffect, useState } from "react";

export const Card = memo(function Card({
  title,
  description,
  image,
  to,
  alt,
  direction = "column",
  customPadding,
}: CardProps) {
  const [hasContent, setHasContent] = useState<boolean>(false);
  const [hasImage, setHasImage] = useState<boolean>(false);
  const router = useRouter();

  function handleHasImage() {
    if (!image) {
      setHasImage(true);
      return;
    }
    setHasImage(false);
  }

  function handleHasContent() {
    if (!title || !description) {
      setHasContent(true);
      return;
    }
    setHasContent(false);
  }

  useEffect(handleHasContent, [title, description]);
  useEffect(handleHasImage, [image]);

  function handleClick() {
    if (!!to) {
      router.push(to);
      return;
    }
    return;
  }

  return (
    <div
      className={styles.card}
      onClick={handleClick}
      style={{ padding: customPadding ?? "8px", flexDirection: direction }}
    >
      {hasImage && <Image src={image ?? ""} alt={alt ?? ""} className={styles.card__image} />}
      {hasContent && (
        <React.Fragment>
          <h3 className={styles.card__title}>{title}</h3>
          <p className={styles.card__description}>{description}</p>
        </React.Fragment>
      )}
    </div>
  );
});
