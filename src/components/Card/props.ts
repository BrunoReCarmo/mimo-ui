import { Direction, Nullable } from "@/models";

export interface CardProps extends Direction {
  title: Nullable<string>;
  description: Nullable<string>;
  image: Nullable<string>;
  to?: string;
  alt?: string;
  customPadding?: string;
  variant?: "outline" | "solid";
} 