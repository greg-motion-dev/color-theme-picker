import { initialColors } from "./lib/colors";
import { useState } from "react";
import Color from "./Components/Color/Color";
import ColorForm from "./Components/ColorForm/ColorForm.jsx";
import "./App.css";

function App() {
  //1. Set Up state for new color entries.
  const [colorEntries, setColorEntries] = useState(initialColors);

  function handleAddColor(newColorEntry) {
    setColorEntries([
      { id: crypto.randomUUID(), ...newColorEntry },
      ...colorEntries,
    ]);
  }

  function handleDeleteColor(deleteColorEntry) {
    return setColorEntries(
      colorEntries.filter((colorEntry) => colorEntry.id !== deleteColorEntry),
    );
  }

  return (
    <>
      <h1 id="form-title">Color Theme Creator</h1>
      <ColorForm onAddColor={handleAddColor} />
      {colorEntries.length === 0 ? (
        <p>No colors here, please select and add some colors!</p>
      ) : (
        colorEntries.map((initialColor, index) => {
          return (
            <Color
              key={initialColor.id}
              id={initialColor.id}
              hex={initialColor.hex}
              role={initialColor.role}
              contrastText={initialColor.contrastText}
              onDeleteColor={handleDeleteColor}
            />
          );
        })
      )}
    </>
  );
}

export default App;
