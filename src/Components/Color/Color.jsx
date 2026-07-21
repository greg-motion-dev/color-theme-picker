import "./Color.css";

export default function Color({ hex, role, contrastText }) {
  return (
    <div
      className="color-card"
      style={{ backgroundColor: `${hex}`, color: `${contrastText}` }}
    >
      <h2 className="color-card-headline">{hex}</h2>
      <p className="color-card-role">{role}</p>
      <p>contrast:{contrastText}</p>
    </div>
  );
}
