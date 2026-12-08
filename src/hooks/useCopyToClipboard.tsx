import { useState } from "react";

function useCopyToClipboard(text: string) {
  const [copied, setCopied] = useState<boolean>(false);
  const copy = () => {
    navigator.clipboard
      .writeText(text)
      .then(() => setCopied(true))
      .catch(() => setCopied(false));
  };
  return [copied, copy] as const;
}

export default useCopyToClipboard;
