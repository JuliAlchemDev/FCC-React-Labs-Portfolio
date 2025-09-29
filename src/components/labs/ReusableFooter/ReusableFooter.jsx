import { useState } from "react";
import "./styles.css";

export const ReusableFooter = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section id='reusable-footer' className="project">
        <h2 className="project-name">Reusable Footer</h2>

        <footer id="footer">
          <ul id="footer-list">
            <details id="about-link">
              <summary id="about-summary">About</summary>
              <section id="about-section">
                <img
                  src="https://media.licdn.com/dms/image/v2/D4D03AQEPO6spWgHMyw/profile-displayphoto-shrink_100_100/B4DZQRqqU7HwAc-/0/1735463184129?e=1761782400&v=beta&t=JTXEzTS6-1sEKNyHHbTwyM3t8ZeIhqdWtxrpkkYQhQg"
                  alt="photo"
                  id="about-section--img"
                />
                <h2 id="about-section--h2">Julia Alkhimova ©</h2>
                <p className="about-section--p">👋🏻 Hi everyone and welcome to my <span style={{color:'white'}}>React</span> coding adventure!</p>
                <p className="about-section--p">
                  I'm currently diving into the <span style={{color:'white'}}>Front-End Libraries</span> section at <span style={{color:'white'}}>FreeCodeCamp</span>,
                  and decided to gather all the labs I've been working on into this portafolio.
                </p>
                
                <p className="about-section--p">
                  Feel free to explore, click around, and drop some feedback.
                  You can also find me on <span style={{color:'white'}}>GitHub</span> and <span style={{color:'white'}}>Linkedin</span> where I post more of my coding projects.
                </p>
              </section>
            </details>

            <li className="footer-item">
              <button aria-expanded="false" className="footer-item__button">
                React Fundamentals
              </button>
              <ul className="footer-item__list">
                <li>
                  <a href="#reusable-footer" className="item__list--links">
                    Reusable Footer
                  </a>
                </li>
                <li>
                  <a href="#mood-board" className="item__list--links">
                    Mood Board
                  </a>
                </li>
              </ul>
            </li>

            <li className="footer-item">
              <button aria-expanded="false" className="footer-item__button">
                React State & Hooks
              </button>
              <ul className="footer-item__list">
                <li>
                  <a href="#color-picker-app" className="item__list--links">
                    Color Picker App
                  </a>
                </li>
                <li>
                  <a href="#otp-generator" className="item__list--links">
                    OTP Generator
                  </a>
                </li>
                <li>
                  <a href="#event-rsvp-form" className="item__list--links">
                    Event RSVP Form
                  </a>
                </li>
                <li>
                  <a href="#currency-converter" className="item__list--links">
                    Currency Converter
                  </a>
                </li>
                <li>
                  <a href="#tic-tac-toe" className="item__list--links">
                    Tic-Tac-Toe
                  </a>
                </li>
              </ul>
            </li>

            <li className="footer-item">
              <button aria-expanded="false" className="footer-item__button">
                Social
              </button>
              <ul className="footer-item__list">
                <li>
                  <a
                    href="https://github.com/JuliAlchemDev"
                    target="_blank"
                    className="item__list--links"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522 0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.127-1.554-.385-.207-.936-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907.096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956-.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.193 10.193 0 0 1 2.75-.371c.936 0 1.871.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.513.221 2.64.111 2.915.701.77 1.127 1.747 1.127 2.956 0 4.222-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035 0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12c0-6.077-4.922-11-11-11Z"></path>
                    </svg>
                    JuliAlchemDev
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/julialkhimova/"
                    target="_blank"
                    className="item__list--links"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
                    </svg>{" "}
                    Julia Alkhimova
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </footer>
      </section>

      <section className="project-details--section">
        <h3 className="project-details--h3">Build a Reusable Footer</h3>
        <details
          className="project-details--details"
          open={open}
          onToggle={(e) => setOpen(e.target.open)}
        >
          <summary className="project-details--summary">
            {open ? "Show User Stories" : "View Code"}
          </summary>
          <pre className="project-details--solution">{`
export const Footer = () => {
  return (
    <footer id="footer">
          <ul id="footer-list">
            <details id="about-link">
              <summary id="about-summary">About</summary>
              <section id="about-section">
                <img
                  src="#"
                  alt="photo"
                  id="about-section--img"
                />
                <p>Julia Alkhimova ©</p>
                <p className="about-section--p">
                👋🏻 Hi everyone and welcome to my 
                <span style={{color:'white'}}>React</span> coding adventure!
                </p>
                <p className="about-section--p">
                  I'm currently diving into the 
                  <span style={{color:'white'}}>Front-End Libraries</span> section at 
                  <span style={{color:'white'}}>FreeCodeCamp</span>,
                  and decided to gather all the labs I've been working on 
                  into this portafolio.
                </p>
                
                <p className="about-section--p">
                  Feel free to explore, click around, and drop some feedback.
                  You can also find me on 
                  <span style={{color:'white'}}>GitHub</span> and 
                  <span style={{color:'white'}}>Linkedin</span> 
                  where I post more of my coding projects.
                </p>
              </section>
            </details>

            <li className="footer-item">
              <button aria-expanded="false" className="footer-item__button">
                React Fundamentals
              </button>
              <ul className="footer-item__list">
                <li>
                  <a href="#" className="item__list--links">Reusable Footer</a>
                </li>
                <li>
                  <a href="#" className="item__list--links">Mood Board</a>
                </li>
              </ul>
            </li>

            <li className="footer-item">
              <button aria-expanded="false" className="footer-item__button">
                React State & Hooks
              </button>
              <ul className="footer-item__list">
                <li>
                  <a href="#" className="item__list--links">Color Picker App</a>
                </li>
                <li>
                  <a href="#" className="item__list--links">OTP Generator</a>
                </li>
                <li>
                  <a href="#" className="item__list--links">Event RSVP Form</a>
                </li>
                <li>
                  <a href="#" className="item__list--links">Currency Converter</a>
                </li>
                <li>
                <a href="#" className="item__list--links">Tic-Tac-Toe</a>
                </li>
              </ul>
            </li>

            <li className="footer-item">
              <button aria-expanded="false" className="footer-item__button">
                Social
              </button>
              <ul className="footer-item__list">
                <li>
                  <a
                    href="#"
                    target="_blank"
                    className="item__list--links"
                  >Github</a>
                </li>
                <li>
                  <a
                    href="#"
                    target="_blank"
                    className="item__list--links"
                  >Linkedin</a>
                </li>
              </ul>
            </li>
          </ul>
        </footer>
  );
};
`}</pre>
        </details>
        <h4 className="user-stories--h4">User Stories:</h4>
        <ol className="user-stories--list">
          <li className="user-stories--list-text">
            You should export a <code>Footer</code> component.
          </li>
          <li className="user-stories--list-text">
            Your <code>Footer</code> component should return a{" "}
            <code>footer</code> element that contains all the other elements.
          </li>
          <li className="user-stories--list-text">
            Your <code>footer</code> element should have:
          </li>
          <ul className="user-stories--subList">
            <li className="user-stories--subList-text">
              At least three unordered lists, each with at least two list items.
            </li>
            <li className="user-stories--subList-text">
              At least one paragraph element with a copyright <code>©</code>{" "}
              symbol.
            </li>
            <li className="user-stories--subList-text">
              At least three links with the <code>href</code> value set to{" "}
              <code>#</code> and the link content set to an icon or text of your
              choice.
            </li>
          </ul>
        </ol>
      </section>
    </>
  );
};
