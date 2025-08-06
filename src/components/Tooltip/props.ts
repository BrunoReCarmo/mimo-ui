import { Position } from "@/models";

export interface TooltipProps extends Position {
  text: string;
  variant: "solid" | "outline";
}