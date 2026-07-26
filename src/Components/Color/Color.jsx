import { initialColors } from "../../lib/colors";
import ColorForm from "../ColorForm/ColorForm";
import CopyToClipboard from "../CopyToClipboard/CopyToClipboard";
import "./Color.css";
import { useState, useEffect } from "react";
import DeleteIcon from "../../../assets/delete.svg?react";
import EditIcon from "../../../assets/edit.svg?react";
import ConfirmIcon from "../../../assets/confirm.svg?react";
import CancelIcon from "../../../assets/cancel.svg?react";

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
  const [isChecked, setIsChecked] = useState(null);

  async function fetchContrast(fcolor, bcolor) {
    try {
      const response = await fetch(
        `https://webaim.org/resources/contrastchecker/?fcolor=${encodeURIComponent(
          fcolor,
        )}&bcolor=${encodeURIComponent(bcolor)}&api=`,
      );
      const data = await response.json();
      setIsChecked(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchContrast(contrastText, hex);
  }, [contrastText, hex]);

  const themeClass =
    contrastText === "#000000" ? "theme-dark-text" : "theme-light-text";

  return (
    <div
      className={`color-card ${isEditing ? "is-editing" : ""} ${themeClass}`}
      style={{ backgroundColor: `${hex}`, color: `${contrastText}` }}
    >
      {isEditing && (
        <div className="edit-popout">
          <div className="edit-popout-header">
            <h3>Edit Color</h3>
            <button
              className="button-color-card solid-icon-button"
              type="button"
              aria-label="cancel edit color button"
              title="Cancel Edit"
              onClick={() => setIsEditing(false)}
            >
              <CancelIcon className="svg" aria-hidden="true" />
            </button>
          </div>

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
        </div>
      )}

      {/* Force the container to stay visible if a menu is open inside it */}
      <div
        className={`container-buttons-color-card ${showConfirmation || isEditing ? "force-show" : ""}`}
      >
        <button
          className="button-color-card"
          type="button"
          aria-label="edit color button"
          title="Edit Color"
          onClick={() => setIsEditing(true)}
        >
          <EditIcon className="svg" aria-hidden="true" />
        </button>

        {showConfirmation ? (
          <div className="delete-confirmation">
            <span className="delete-text">Delete?</span>
            <button
              className="button-color-card solid-icon-button"
              type="button"
              title="Cancel Delete"
              onClick={() => setShowConfirmation(false)}
            >
              <CancelIcon className="svg" aria-hidden="true" />
            </button>
            <button
              className="button-color-card confirm-delete"
              type="button"
              title="Confirm Delete"
              onClick={() => onDeleteColor(id)}
            >
              <DeleteIcon className="svg" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            className="button-color-card"
            type="button"
            aria-label="delete color button"
            title="Delete Color"
            onClick={() => setShowConfirmation(true)}
          >
            <DeleteIcon className="svg" aria-hidden="true" />
          </button>
        )}

        <CopyToClipboard hex={hex} />
      </div>

      <div className="glass-panel" style={{ color: contrastText }}>
        <h2 className="pantone-hex">{hex}</h2>
        <p className="pantone-role">{role}</p>
        <div className="pantone-metrics">
          <p>Contrast: {contrastText}</p>
          {isChecked && <p>Score: {isChecked.ratio}</p>}
        </div>
      </div>
    </div>
  );
}
