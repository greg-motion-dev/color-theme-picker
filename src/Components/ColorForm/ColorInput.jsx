export default function ColorInput({
  value,
  label,
  id,
  name,
  onChange,
  placeholder,
  ariaLabel,
}) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        value={value}
        onChange={onChange}
        id={id}
        name={name}
        type="text"
        placeholder={placeholder}
        autoComplete="off"
        aria-label={ariaLabel}
      ></input>
      <input type="color" onChange={onChange} value={value}></input>
    </>
  );
}
