import "./Color.css";
import { useState } from "react";

export default function Color({
  hex,
  role,
  id,
  contrastText,
  onDeleteColor,
  colorEntry,
}) {
  const [showConfirmation, setShowConfirmation] = useState(false);

  return (
    <div
      className="color-card"
      style={{ backgroundColor: `${hex}`, color: `${contrastText}` }}
    >
      <h2 className="color-card-headline">{hex}</h2>
      <p className="color-card-role">{role}</p>
      <p>contrast:{contrastText}</p>

      {showConfirmation ? (
        <>
          <span className="color-card-headline">really delete?</span>
          <button type="button" onClick={() => setShowConfirmation(false)}>
            cancel
          </button>
          <button type="button" onClick={() => onDeleteColor(id)}>
            delete
          </button>
        </>
      ) : (
        <button
          type="button"
          aria-label="delete color button"
          onClick={() => setShowConfirmation(true)}
        >
          delete
        </button>
      )}
    </div>
  );
}
