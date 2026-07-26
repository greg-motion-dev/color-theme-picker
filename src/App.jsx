import { initialColors } from "./lib/colors";
import useLocalStorageState from "use-local-storage-state";
import Color from "./Components/Color/Color";
import ColorForm from "./Components/ColorForm/ColorForm.jsx";
import "./App.css";

function App() {
  const [colorEntries, setColorEntries] = useLocalStorageState("color-card", {
    defaultValue: initialColors,
  });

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

  function handleUpdateColor(idToUpdate, newColorData) {
    return setColorEntries(
      colorEntries.map((colorEntry) => {
        if (colorEntry.id === idToUpdate) {
          return { id: idToUpdate, ...newColorData };
        }
        return colorEntry;
      }),
    );
  }

  return (
    <>
      <h1 id="form-title">Color Theme Creator</h1>
      <ColorForm onAddColor={handleAddColor} />
      <div className="container-main-grid">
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
                onUpdateColor={handleUpdateColor}
              />
            );
          })
        )}
      </div>
    </>
  );
}

export default App;
