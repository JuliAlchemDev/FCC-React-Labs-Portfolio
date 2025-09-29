import { useState } from "react";
import "./styles.css";

export function ColorPicker() {
  const [open, setOpen] = useState(false);

  const [inputColor, setInputColor] = useState("#ffffff");
  const [sectionColor, setSectionColor] = useState({inputColor});

  const handleColorChange = (e) => {
    setInputColor(e.target.value);
    setSectionColor(e.target.value);
  };

  return (
    <>
      <section id="color-picker-app" className="project">
        <h2 className="project-name">Color Picker App</h2>

        <section
          id="color-picker-container"
          style={{ background: sectionColor }}
        >
          <p id="color-picker-text">
            Choose a color using the color input below:
          </p>
          <input
            type="color"
            value={inputColor}
            id="color-input"
            onChange={handleColorChange}
          />
        </section>
      </section>

      <section className="project-details--section">
        <h3 className="project-details--h3">Build a Color Picker App</h3>
        <details
          className="project-details--details"
          open={open}
          onToggle={(e) => setOpen(e.target.open)}
        >
          <summary className="project-details--summary">
            {open ? "Show User Stories" : "View Code"}
          </summary>
          <pre className="project-details--solution">{`
const { useState } = React;

export const ColorPicker = () => {
  const [inputColor, setInputColor] = useState("#ffffff");
  const [sectionColor, setSectionColor] = useState({ inputColor });

  const handleColorChange = (e) => {
    setInputColor(e.target.value);
    setSectionColor(e.target.value);
  };

  return (
    <section id="color-picker-container" style={{ background: sectionColor }}>
      <p>Choose a color using the color input below:</p>
      <input
        type="color"
        value={inputColor}
        id="color-input"
        onChange={handleColorChange}
      />
    </section>
  );
};
                `}</pre>
        </details>
        <h4 className="user-stories--h4">User Stories:</h4>
        <ol className="user-stories--list">
          <li className="user-stories--list-text">
            You should define and export a <code>ColorPicker</code> component.
          </li>
          <li className="user-stories--list-text">
            You should use the <code>useState</code> hook.
          </li>
          <li className="user-stories--list-text">
            You should have a <code>#color-picker-container</code> element with
            a white background.
          </li>
          <li className="user-stories--list-text">
            You should have a <code>#color-input</code> element which should be
            a <code>color</code> input.
          </li>
          <li className="user-stories--list-text">
            Your <code>#color-input</code> should be a child of{" "}
            <code>#color-picker-container</code>.
          </li>
          <li className="user-stories--list-text">
            When <code>#color-input</code> is changed,{" "}
            <code>#color-picker-container</code> should have its background set
            to that new value.
          </li>
        </ol>
      </section>
    </>
  );
}
