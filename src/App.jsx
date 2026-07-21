import { initialColors } from "./lib/colors";
import Color from "./Components/Color/Color";
import "./App.css";

function App() {
  return (
    <>
      <h1>Theme Creator</h1>
      // display colors here
      {initialColors.map((initialColor, index) => {
        return (
          <Color
            key={initialColor.id}
            hex={initialColor.hex}
            role={initialColor.role}
            contrastText={initialColor.contrastText}
          />
        );
      })}
    </>
  );
}

export default App;
