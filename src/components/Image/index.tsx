import { ImgHTMLAttributes, memo } from "react";

export const Image = memo(function Image(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <img {...props} />;
}); 