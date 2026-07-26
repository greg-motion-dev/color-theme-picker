import { useState, useEffect } from "react";
import CopyIcon from "../../../assets/copy.svg?react";
import ConfirmIcon from "../../../assets/confirm.svg?react";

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
      <button className="button-color-card" onClick={() => clipboardAPI(hex)}>
        {copied ? (
          <span>
            {" "}
            <ConfirmIcon
              title="Copy Color"
              className="svg"
              aria-hidden="true"
            />
          </span>
        ) : (
          <span>
            <CopyIcon title="Copy Color" className="svg" aria-hidden="true" />
          </span>
        )}
      </button>
    </>
  );
}
