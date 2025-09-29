import { useState } from "react";
import "./styles.css";

export function EventRSVPForm() {
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [numberOfAttendees, setNumberOfAttendees] = useState("");
  const [dietaryPref, setDietaryPref] = useState("");
  const [hasGuests, setHasGuests] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <>

     <section id='event-rsvp-form' className="project">
        <h2 className="project-name">Event RSVP Form</h2>

        <form className="rsvp-form" onSubmit={handleSubmit}>
          <label htmlFor="name" className="rsvp-form__label">
            Name:
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rsvp-form__input"
            required
          />

          <label htmlFor="email" className="rsvp-form__label">
            Email:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rsvp-form__input"
            required
          />

          <label htmlFor="numberOfAttendees" className="rsvp-form__label">
            Number of Attendees:
          </label>
          <input
            type="number"
            id="numberOfAttendees"
            name="numberOfAttendees"
            placeholder="Number of Attendees"
            value={numberOfAttendees}
            onChange={(e) => setNumberOfAttendees(Number(e.target.value))}
            className="rsvp-form__input"
            required
          />

          <label htmlFor="dietaryPref" className="rsvp-form__label">
            Dietary Preferences:
          </label>
          <input
            type="text"
            id="dietaryPref"
            name="dietaryPref"
            placeholder="Dietary Preferences (Optional)"
            value={dietaryPref}
            onChange={(e) => setDietaryPref(e.target.value)}
            className="rsvp-form__input"
          />

          <label htmlFor="hasGuests" className="rsvp-form__label">
            Bringing additional guests?
          </label>
          <input
            type="checkbox"
            id="hasGuests"
            name="hasGuests"
            onChange={(e) => setHasGuests(e.target.checked)}
            className="rsvp-form__input"
          />

          <button type="submit" className="rsvp-form__button">
            Submit RSVP
          </button>
        </form>

        {submitted && (
          <section className="rsvp-form--submitted">
            <h3>RSVP Submitted!</h3>
            <p>Name: <strong>{name}</strong></p>
            <p>Email: <strong>{email}</strong></p>
            <p>Number of attendees: <strong>{numberOfAttendees}</strong></p>
            <p>Dietary preferences: {dietaryPref === ''? <strong>None</strong>: <strong>{dietaryPref}</strong>}</p>
            <p>
              Bringing additional guests: 
              {hasGuests === true ? <strong>Yes</strong> : <strong>No</strong>}
            </p>
          </section>
        )}

      </section>
      <section className="project-details--section">
        <h3 className="project-details--h3">Build an Event RSVP</h3>
        <details className="project-details--details" open={open} onToggle={(e) => setOpen(e.target.open)}>
          <summary className="project-details--summary">{open ? "Show User Stories" : "View Code"}</summary>
          <pre className="project-details--solution">{`
const { useState } = React;

export function EventRSVPForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [numberOfAttendees, setNumberOfAttendees] = useState("");
  const [dietaryPref, setDietaryPref] = useState("");
  const [hasGuests, setHasGuests] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <>
      <h2> Event RSVP Form</h2>

        <form className="rsvp-form" onSubmit={handleSubmit}>
          <label htmlFor="name" className="rsvp-form__label">
            Name:
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rsvp-form__input"
            required
          />

          <label htmlFor="email" className="rsvp-form__label">
            Email:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rsvp-form__input"
            required
          />

          <label htmlFor="numberOfAttendees" className="rsvp-form__label">
            Number of Attendees:
          </label>
          <input
            type="number"
            id="numberOfAttendees"
            name="numberOfAttendees"
            placeholder="Number of Attendees"
            value={numberOfAttendees}
            onChange={(e) => setNumberOfAttendees(Number(e.target.value))}
            className="rsvp-form__input"
            required
          />

          <label htmlFor="dietaryPref" className="rsvp-form__label">
            Dietary Preferences:
          </label>
          <input
            type="text"
            id="dietaryPref"
            name="dietaryPref"
            placeholder="Dietary Preferences (Optional)"
            value={dietaryPref}
            onChange={(e) => setDietaryPref(e.target.value)}
            className="rsvp-form__input"
          />

          <label htmlFor="hasGuests" className="rsvp-form__label">
            Bringing additional guests?
          </label>
          <input
            type="checkbox"
            id="hasGuests"
            name="hasGuests"
            onChange={(e) => setHasGuests(e.target.checked)}
            className="rsvp-form__input"
          />

          <button type="submit" className="rsvp-form__button">
            Submit RSVP
          </button>
        </form>

        {submitted && (
          <section className="rsvp-form--submitted">
            <h3>RSVP Submitted!</h3>
            <p>Name: {name}</p>
            <p>Email: {email}</p>
            <p>Number of attendees: {numberOfAttendees}</p>
            <p>Dietary preferences: {dietaryPref}</p>
            <p>
              Bringing additional guests:{" "}
              {hasGuests === true ? <strong>Yes</strong> : <strong>No</strong>}
            </p>
          </section>
        )}
    </>
  );
}
          `}</pre>
        </details>
        <h4 className="user-stories--h4">User Stories:</h4>
        <ol className="user-stories--list">
          <li className="user-stories--list-text">
            You should create a form with fields for name, email, number of
            attendees, dietary preferences, and an option to indicate if you are
            bringing additional guests.
          </li>
          <li className="user-stories--list-text">
            You should have a text input field where you would enter your name
            (mandatory).
          </li>
          <li className="user-stories--list-text">
            You should have an email input field where you would enter your
            email address (mandatory). The form should validate the format to
            ensure it is a proper email.
          </li>
          <li className="user-stories--list-text">
            You should have a number input field where you would enter the
            number of attendees in the form (mandatory), and the number should
            not be less than one.
          </li>
          <li className="user-stories--list-text">
            You should have a text input field where you would enter your
            dietary preferences, and this information should be optional.
          </li>
          <li className="user-stories--list-text">
            You should be able to check or uncheck a checkbox to indicate
            whether you are bringing additional guests.
          </li>
          <li className="user-stories--list-text">
            You should have a button which submits the form, and the form should
            not cause the page to reload upon submission.
          </li>
          <li className="user-stories--list-text">
            You should see a confirmation message displayed below the form after
            submitting, followed by the details provided (name, email, number of
            attendees, dietary preferences, and optional additional guests).
          </li>
        </ol>
      </section>

     
    </>
  );
}
