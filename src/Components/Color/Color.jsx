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

  //contrast checker
  async function fetchContrast(fcolor, bcolor) {
    try {
      const response = await fetch(
        `https://webaim.org/resources/contrastchecker/?fcolor=${encodeURIComponent(fcolor)}&bcolor=${encodeURIComponent(bcolor)}&api=`,
      );
      const data = await response.json();
      setIsChecked(data);
    } catch (error) {
      console.log(error);
    }
    return;
  }

  useEffect(() => {
    fetchContrast(contrastText, hex);
  }, [contrastText, hex]);

  return (
    <div
      className="color-card"
      style={{ backgroundColor: `${hex}`, color: `${contrastText}` }}
    >
      {/* {Ternary for edit button } */}
      <div className="container-buttons-color-card">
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
              className="button-color-card"
              type="button"
              aria-label="cancel edit color button"
              onClick={() => setIsEditing(false)}
            >
              <CancelIcon className="svg" aria-hidden="true" />
            </button>
          </>
        ) : (
          <button
            className="button-color-card"
            type="button"
            aria-label="edit color button"
            onClick={() => setIsEditing(true)}
          >
            <EditIcon className="svg" aria-hidden="true" />
          </button>
        )}

        {/* {Ternary for delete button } */}
        {showConfirmation ? (
          <>
            <span className="color-card-headline">really delete?</span>
            <button
              className="button-color-card"
              type="button"
              onClick={() => setShowConfirmation(false)}
            >
              <CancelIcon className="svg" aria-hidden="true" />
            </button>
            <button
              className="button-color-card"
              type="button"
              onClick={() => onDeleteColor(id)}
            >
              <DeleteIcon className="svg" aria-hidden="true" />
            </button>
          </>
        ) : (
          <button
            className="button-color-card"
            type="button"
            aria-label="delete color button"
            onClick={() => setShowConfirmation(true)}
          >
            <DeleteIcon className="svg" aria-hidden="true" />
          </button>
        )}

        <CopyToClipboard hex={hex} />
      </div>
      <p className="color-card-role">{role}</p>
      <p>contrast:{contrastText}</p>

      {/* {Ternary for contrast check button } */}
      {isChecked && (
        <>
          <p className="color-card-highlight">
            Contrast Score: {isChecked.ratio}
          </p>
          {/* <p>AA:{isChecked.AA}</p>
          <p>AALarge:{isChecked.AALarge}</p>
          <p>AAA: {isChecked.AAA}</p>
          <p>AAALarge: {isChecked.AAALarge}</p> */}
        </>
      )}
      <h2 className="color-card-headline">{hex}</h2>
    </div>
  );
}
