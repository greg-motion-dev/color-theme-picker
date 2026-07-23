import { useState, useEffect } from "react";

export default function CopyToClipboard({ hex }) {
  const [copied, setCopied] = useState(false);

  async function clipboardAPI(hex) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(true);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (copied) {
      const timerID = setTimeout(() => {
        setCopied(false);
      }, 3000);
      //clearance
      return () => clearTimeout(timerID);
    }
  }, [copied]);

  return (
    <>
      <button onClick={() => clipboardAPI(hex)}>
        {copied ? <span>color copied!</span> : <span>copy color</span>}
      </button>
    </>
  );
}
