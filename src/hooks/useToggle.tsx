import { useState } from "react";

function useToggle() {
  const [open, setOpen] = useState<boolean>(false);
  const change = () => {
    setOpen(!open);
  };
  return {
    open,
    change,
  };
}

export default useToggle;
