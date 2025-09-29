import { useState, useEffect } from "react";
import "./styles.css";

export function OTPGenerator() {
  const [open, setOpen] = useState(false);

  const [password, setPassword] = useState("");

  const [isDisabled, setIsDisabled] = useState(false);
  const [countDown, setCountDown] = useState(0);
  const [message, setMessage] = useState("");

  const handleGenerateOTP = () => {
    setPassword(Math.floor(100000 + Math.random() * 900000));
    setCountDown(5);
    setIsDisabled(true);
    setMessage("Expires in: 5 seconds");
  };

  useEffect(() => {
    if (countDown > 0) {
      setMessage(`Expires in: ${countDown} seconds`);
      const timer = setInterval(() => {
        setCountDown((prev) => prev - 1);
      }, 1000);
      return () => {
        clearInterval(timer);
      };
    } else if (countDown === 0 && isDisabled) {
      setIsDisabled(false);
      setMessage("OTP expired. Click the button to generate a new OTP.");
    }
  }, [countDown, isDisabled]);
  return (
    <>

      <section className="project-details--section">
        <h3 className="project-details--h3">Build a One-Time Password Generator</h3>
        <details className="project-details--details" open={open} onToggle={(e) => setOpen(e.target.open)}>
          <summary className="project-details--summary">{open ? "Show User Stories" : "View Code"}</summary>
          <pre className="project-details--solution">{`
const { useState, useEffect, useRef } = React;

export const OTPGenerator = () => {
  const [password, setPassword] = useState("");

  const [isDisabled, setIsDisabled] = useState(false);
  const [countDown, setCountDown] = useState(0);
  const [message, setMessage] = useState("");

  const handleGenerateOTP = () => {
    setPassword(Math.floor(100000 + Math.random() * 900000));
    setCountDown(5);
    setIsDisabled(true);
    setMessage("Expires in: 5 seconds");
  };

  useEffect(() => {
    if (countDown > 0) {
      setMessage(\`Expires in: \${countDown} seconds\`);
      const timer = setInterval(() => {
        setCountDown((prev) => prev - 1);
      }, 1000);
      return () => {
        clearInterval(timer);
      };
    } else if (countDown === 0 && isDisabled) {
      setIsDisabled(false);
      setMessage("OTP expired. Click the button to generate a new OTP.");
    }
  }, [countDown, isDisabled]);

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display">
        {password ? password : "Click 'Generate OTP' to get a code"}
      </h2>
      <p id="otp-timer" aria-live="polite">
        {message}
      </p>
      <button
        id="generate-otp-button"
        onClick={handleGenerateOTP}
        disabled={isDisabled}
      >
        Generate OTP
      </button>
    </div>
  );
};
          `}</pre>
        </details>
        <h4 className="user-stories--h4">User Stories:</h4>
        <ol className="user-stories--list">
          <li className="user-stories--list-text">
            You should use the <code>useEffect</code> hook to manage the
            countdown timer.
          </li>
          <li className="user-stories--list-text">
            Your <code>OTPGenerator</code> component should return a{" "}
            <code>div</code> element with the class name <code>container</code>.
          </li>
          <li className="user-stories--list-text">
            The div having the class container should include the following
            elements:
            <ul className="user-stories--subList">
              <li className="user-stories--subList-text">
                An <code>h1</code> element with the ID <code>otp-title</code>{" "}
                and text <code>"OTP Generator"</code>.
              </li>
              <li className="user-stories--subList-text">
                An <code>h2</code> element with the ID <code>otp-display</code>{" "}
                that either displays the message{" "}
                <code>"Click 'Generate OTP' to get a code"</code> or shows the
                generated OTP if one is available.
              </li>
              <li className="user-stories--subList-text">
                A <code>p</code> element with the ID <code>otp-timer</code> and{" "}
                <code>aria-live</code> attribute set to a valid value that:
              </li>
              <ul className="user-stories--subList">
                <li className="user-stories--subList-text">Starts off empty.</li>
                <li className="user-stories--subList-text">
                  Displays <code>"Expires in: X seconds"</code> after the button
                  is clicked, where <code>X</code> represents the remaining time
                  before the OTP expires.
                </li>
                <li className="user-stories--subList-text">
                  Shows the message{" "}
                  <code>
                    "OTP expired. Click the button to generate a new OTP."
                  </code>{" "}
                  once the countdown reaches <code>0</code>.
                </li>
              </ul>
            </ul>
          </li>
          <li className="user-stories--list-text">
            You should ensure the countdown timer stops automatically once it
            reaches <code>0</code> seconds to prevent unnecessary updates.
          </li>
          <li className="user-stories--list-text">The generated OTP should be 6 digits long.</li>
        </ol>
      </section>

      <section id="otp-generator" className="project">
        <h2 className="project-name">OTP Generator</h2>

        {/* {password ? (
          <p id="otp-display-password">{password}</p>
        ) : (
          <p id="otp-display">Click 'Generate OTP' to get a code</p>
        )} */}

        <p id='otp-display'>{
          password ? 
          password.toString().split('').map((digit, index)=><span className='otp-digit' key={index}>{digit}</span>)
          : "Click 'Generate OTP' to get a code"
          
          }
          </p>

        <p id="otp-timer" aria-live="polite">
          {message}
        </p>
        <button
          id="generate-otp-button"
          onClick={handleGenerateOTP}
          disabled={isDisabled}
        >
          Generate OTP
        </button>
      </section>
    </>
  );
}
