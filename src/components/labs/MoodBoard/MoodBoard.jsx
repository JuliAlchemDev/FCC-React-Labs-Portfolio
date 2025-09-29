import { useState } from "react";
import "./styles.css";

export const MoodBoardItem = ({ color, image, description }) => {
  return (
    <div className="mood-board-item" style={{ backgroundColor: color }}>
      <img className="mood-board-image" src={image} alt={description} />
      <h3 className="mood-board-text">{description}</h3>
    </div>
  );
};

export function MoodBoard() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="project-details--section">
        <h3 className="project-details--h3">Build a Mood Board</h3>
        <details className="project-details--details" open={open} onToggle={(e) => setOpen(e.target.open)}>
          <summary className="project-details--summary">{open ? "Show User Stories" : "View Code"}</summary>
          <pre className="project-details--solution">{`
export const MoodBoardItem = ({ color, image, description }) => {
  return (
    <div className="mood-board-item" style={{ backgroundColor: color }}>
      <img className="mood-board-image" src={image} alt={description} />
      <h3 className="mood-board-text">{description}</h3>
    </div>
  );
};

export const MoodBoard = () => {
  return (
    <div className="mood-board">
      <h1 className="mood-board-heading">Destination Mood Board</h1>
      <MoodBoardItem
        color="purple"
        image="https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg"
        description="pathway"
      />
      <MoodBoardItem
        color="pink"
        image="https://cdn.freecodecamp.org/curriculum/labs/grass.jpg"
        description="grass"
      />
      <MoodBoardItem
        color="purple"
        image="https://cdn.freecodecamp.org/curriculum/labs/santorini.jpg"
        description="santorini"
      />
      <MoodBoardItem
        color="pink"
        image="https://cdn.freecodecamp.org/curriculum/labs/shore.jpg"
        description="shore"
      />
    </div>
  );
};
          `}</pre>
        </details>
        <h4 className="user-stories--h4">User Stories:</h4>
        <ol className="user-stories--list">
          <li className="user-stories--list-text">
            You should create and export a <code>MoodBoardItem</code> component
            that accepts three props: <code>color</code>, <code>image</code>,
            and <code>description</code>.
          </li>
          <li className="user-stories--list-text">
            Your <code>MoodBoardItem</code> component should return a{" "}
            <code>div</code> with the class <code>mood-board-item</code> as its
            top-level element.
          </li>
          <li className="user-stories--list-text">
            You should set the background color of the{" "}
            <code>.mood-board-item</code> element to the value of the{" "}
            <code>color</code> prop using inline styles.
          </li>
          <li className="user-stories--list-text">
            You should render an <code>img</code> element, with a class of{" "}
            <code>mood-board-image</code> and its <code>src</code> attribute set
            to the value of the <code>image</code> prop, within the{" "}
            <code>.mood-board-item</code> element.
          </li>
          <li className="user-stories--list-text">
            You should render an <code>h3</code> element, with a class of{" "}
            <code>mood-board-text</code> and its text the value of the{" "}
            <code>description</code> prop, within the{" "}
            <code>.mood-board-item</code> element.
          </li>
          <li className="user-stories--list-text">
            You should create and export a <code>MoodBoard</code>.
          </li>
          <li className="user-stories--list-text">
            Your <code>MoodBoard</code> component should return a{" "}
            <code>div</code> as its top-level element.
          </li>
          <li className="user-stories--list-text">
            Your <code>MoodBoard</code> component should render an{" "}
            <code>h1</code> element with a class of{" "}
            <code>mood-board-heading</code> and the text{" "}
            <code>Destination Mood Board</code>.
          </li>
          <li className="user-stories--list-text">
            Your <code>MoodBoard</code> component should render a{" "}
            <code>div</code> with a class of <code>mood-board</code>.
          </li>
          <li className="user-stories--list-text">
            Your <code>MoodBoard</code> component should render at least three{" "}
            <code>MoodBoardItem</code> components within the{" "}
            <code>.mood-board</code> element, each should pass{" "}
            <code>color</code>, <code>image</code>, and <code>description</code>{" "}
            props with valid values.
          </li>
        </ol>
      </section>

      <section id="mood-board" className="project">
        <h2></h2>
        <div className="mood-board">
          <h1 className="mood-board-heading">Destination Mood Board</h1>
          <MoodBoardItem
            color="var(--accent-blue)"
            image="https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg"
            description="Caribbean"
          />
          <MoodBoardItem
            color="var(--accent-green)"
            image="https://cdn.freecodecamp.org/curriculum/labs/pigeon.jpg"
            description="Istanbul"
          />
          <MoodBoardItem
            color="var(--accent-green)"
            image="https://cdn.freecodecamp.org/curriculum/labs/santorini.jpg"
            description="Santorini"
          />
          <MoodBoardItem
            color="var(--accent-blue)"
            image="https://cdn.freecodecamp.org/curriculum/labs/shore.jpg"
            description="Gawadar Beach"
          />
        </div>
      </section>
    </>
  );
}
