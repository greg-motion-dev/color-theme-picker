import { useState } from "react";
import "./ColorForm.css";

export default function ColorForm({ onAddColor }) {
  const [inputText, setInputText] = useState("");
  const [inputColorPrimary, setInputColorPrimary] = useState("#000000");
  const [inputColorContrast, setInputColorContrast] = useState("#FFFFFF");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    onAddColor(data);
    console.log(data);

    event.target.reset();
  }

  // new entry needs to be added to the latest initialEntries via spread operator
  // while color picker cursor moves, text in input moves.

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

        <label htmlFor="hexcode">Hex</label>
        <input
          id="hexcode"
          value={inputColorPrimary}
          onChange={(e) => setInputColorPrimary(e.target.value)}
          name="hex"
          type="text"
          placeholder="Hexcode"
          autoComplete="off"
          aria-label="Visual color picker for the main color in hexcode format"
        ></input>
        <input
          type="color"
          onChange={(e) => setInputColorPrimary(e.target.value)}
        ></input>
        <label htmlFor="contrastText">Contrast Text</label>
        <input
          id="contrastText"
          value={inputColorContrast}
          onChange={(e) => setInputColorContrast(e.target.value)}
          name="contrastText"
          type="text"
          placeholder="#FFFFFF"
          autoComplete="off"
          aria-label="Visual color picker for the contrast text in hexcode format"
        ></input>
        <input
          type="color"
          onChange={(e) => setInputColorContrast(e.target.value)}
        ></input>
        <button type="submit">add color</button>
      </fieldset>
    </form>
  );
}
