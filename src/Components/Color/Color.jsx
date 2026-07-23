import { initialColors } from "../../lib/colors";
import ColorForm from "../ColorForm/ColorForm";
import CopyToClipboard from "../CopyToClipboard/CopyToClipboard";
import "./Color.css";
import { useState } from "react";

export default function Color({
  hex,
  role,
  id,
  contrastText,
  onDeleteColor,
  colorEntry,
  onUpdateColor,
}) {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div
      className="color-card"
      style={{ backgroundColor: `${hex}`, color: `${contrastText}` }}
    >
      <h2 className="color-card-headline">{hex}</h2>
      <CopyToClipboard hex={hex} />
      <p className="color-card-role">{role}</p>
      <p>contrast:{contrastText}</p>

      {/* {Ternary for delete button } */}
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

      {/* {Ternary for edit button } */}

      {isEditing ? (
        <>
          <ColorForm
            role={role}
            hex={hex}
            contrastText={contrastText}
            buttonText="update"
            onAddColor={(newColorData) => {
              onUpdateColor(id, newColorData);
              setIsEditing(false);
            }}
          />

          <button
            type="button"
            aria-label="cancel edit color button"
            onClick={() => setIsEditing(false)}
          >
            cancel
          </button>
        </>
      ) : (
        <button
          type="button"
          aria-label="edit color button"
          onClick={() => setIsEditing(true)}
        >
          edit
        </button>
      )}
    </div>
  );
}
