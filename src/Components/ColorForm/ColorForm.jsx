import { useState } from "react";
import ColorInput from "./ColorInput";
import "./ColorForm.css";

export default function ColorForm({
  onAddColor,
  role = "Role of color",
  hex = "#000000",
  contrastText = "#FFFFFF",
  buttonText = "add color",
}) {
  const [inputText, setInputText] = useState(role);
  const [inputColorPrimary, setInputColorPrimary] = useState(hex);
  const [inputColorContrast, setInputColorContrast] = useState(contrastText);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    onAddColor(data);
    console.log(data);

    setInputText("");
    setInputColorPrimary("#000000");
    setInputColorContrast("#FFFFFF");
  }

  return (
    <form aria-labelledby="form-title" onSubmit={handleSubmit}>
      <fieldset className="color-form">
        <legend>Pick a Color</legend>

        <label htmlFor="role">Role</label>
        <input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          id="role"
          name="role"
          type="text"
          placeholder="Role"
          autoComplete="off"
          aria-label="The design role this color fills (e.g. primary, secondary, background)"
        ></input>

        <ColorInput
          id="hexcode"
          name="hex"
          label="Hexcode"
          value={inputColorPrimary}
          placeholder="#000000"
          onChange={(e) => setInputColorPrimary(e.target.value)}
          autoComplete="off"
          ariaLabel="Visual color picker for the main color in hexcode format"
        />

        <ColorInput
          id="contrastText"
          name="contrastText"
          label="Contrast Text"
          value={inputColorContrast}
          placeholder="#FFFFFF"
          onChange={(e) => setInputColorContrast(e.target.value)}
          autoComplete="off"
          ariaLabel="Visual color picker for the contrast text in hexcode format"
        />

        <button type="submit">{buttonText}</button>
      </fieldset>
    </form>
  );
}
