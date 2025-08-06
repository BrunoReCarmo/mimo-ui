import { useState } from "react";

export function useToggle(initialValue: boolean = false) {
  const [open, setOpen] = useState<boolean>(initialValue);

  function toggle() {
    setOpen(open => !open);
  }

  return [open, toggle] as const;
}