import "./style.css";
function Input({ ...other }) {
  return <input id="name" type="text" {...other} className="input-custom" />;
}
function SelectOneItems({ items }) {
  return (
    <select className="select-custom">
      <option value="">Choisir une option</option>
      {items.map((index, key) => {
        return (
          <option value={index} key={key}>
            {index}
          </option>
        );
      })}
    </select>
  );
}
function SelectMany({ items }) {
  return (
    <>
      {items.map((index, key) => {
        return (
          <label className="checkbox-wrapper" key={key}>
            <input type="checkbox" className="checkbox-custom" />
            <span className="checkbox-label">{index}</span>
          </label>
        );
      })}
    </>
  );
}
function Fichiers({ id }) {
  return (
    <label htmlFor={id} className="file-upload">
      {/* texte accessible (screen reader) */}
      <span className="sr-only"></span>
      <input id={id} type="file" accept="image/*" className="file-input" />
      <span className="file-content">
        <svg
          className="file-icon"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 16l4-4a3 3 0 014 0l4 4m-2-2l1-1a3 3 0 014 0l1 1M4 20h16a2 2 0 002-2V6a2 2 0 00-2-2H8l-2 2H4a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
        <span className="file-text">Choisir une image</span>
      </span>
    </label>
  );
}
function InputDate() {
  return <input type="date" className="date-custom" />;
}

export { Fichiers, Input, InputDate, SelectMany, SelectOneItems };
