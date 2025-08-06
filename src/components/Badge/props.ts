import { Nullable, Sizes } from "@/models";

export interface BadgeProps extends Sizes {
  customColor?: string;
  to?: Nullable<string>;
  variant?: "solid" | "outline" | "destructive";
}
