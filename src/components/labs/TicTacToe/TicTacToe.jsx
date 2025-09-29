import { useState } from "react";
import './styles.css'

export function TicTacToe() {
  const [open, setOpen] = useState(false);

  const [player, setPlayer] = useState("X");
  const [board, setBoard] = useState(["", "", "", "", "", "", "", "", ""]);
  const [winner, setWinner] = useState(null);
  const winningCombos = [
    // rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (board) => {
    for (let [a, b, c] of winningCombos) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return true;
      }
    }
    return false;
  };

  const handleMove = (index) => {
    if (board[index] !== "" || winner) return;

    const newBoard = [...board];
    newBoard[index] = player;
    setBoard(newBoard);

    if (checkWinner(newBoard)) {
      setWinner(player);
    } else if (!newBoard.includes("")) {
      setWinner("draw");
    } else setPlayer(player === "X" ? "O" : "X");
  };

  const handleResetBoard = () => {
    setBoard(["", "", "", "", "", "", "", "", ""]);
    setPlayer("X");
    setWinner(null);
  };

  return (
    <>
      <section id="tic-tac-toe" className="project">
        <h2 className="project-name">Tic-Tac-Toe</h2>
        {winner === "draw" ? (
          <p id="winner-draw">It's a draw!</p>
        ) : winner ? (
          winner === "X" ? (
            <p className="winner-x">Winner: {winner}</p>
          ) : (
            <p className="winner-o">Winner: {winner}</p>
          )
        ) : player === "X" ? (
          <p className="player-x">
            Next Player: <span>{player}</span>
          </p>
        ) : (
          <p className="player-o">
            Next Player: <span>{player}</span>
          </p>
        )}

        <section id="board">
          {board.map((button, index) => {
            const style = {
              color: button === "X" ? "rgb(163,200, 250)" : "rgb(179,208, 105)",
            };
            return (
              <button
                className="square"
                key={index}
                onClick={() => handleMove(index)}
                style={style}
              >
                {button}
              </button>
            );
          })}
        </section>

        <button id="reset" onClick={handleResetBoard}>
          Reset Game
        </button>
      </section>

      <section className="project-details--section">
        <h3 className="project-details--h3">Build a Tic-Tac-Toe Game</h3>
        <details className="project-details--details" open={open} onToggle={(e) => setOpen(e.target.open)}>
          <summary className="project-details--summary">{open ? "Show User Stories" : "View Code"}</summary>
          <pre className="project-details--solution">{`
const { useState } = React;

export function Board() {
  const [player, setPlayer] = useState("X");
  const [board, setBoard] = useState(["", "", "", "", "", "", "", "", ""]);
  const [winner, setWinner] = useState(null);
  const winningCombos = [
    // rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (board) => {
    for (let [a, b, c] of winningCombos) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return true;
      }
    }
    return false;
  };

  const handleMove = (index) => {
    if (board[index] !== "" || winner) return;

    const newBoard = [...board];
    newBoard[index] = player;
    setBoard(newBoard);

    if (checkWinner(newBoard)) {
      setWinner(player);
    } else if (!newBoard.includes("")) {
      setWinner("draw");
    } else setPlayer(player === "X" ? "O" : "X");
  };

  const handleResetBoard = () => {
    setBoard(["", "", "", "", "", "", "", "", ""]);
    setPlayer("X");
    setWinner(null);
  };

  return (
    <section id="tic-tac-toe-game">
      <h2>Tic-Tac-Toe</h2>

      {winner === "draw" ? (
        <p id="winner-draw">It's a draw!</p>
      ) : winner ? (
        winner === "X" ? (
          <p className="winner-x">Winner: {winner}</p>
        ) : (
          <p className="winner-o">Winner: {winner}</p>
        )
      ) : player === "X" ? (
        <p className="player-x">
          Next Player: <span>{player}</span>
        </p>
      ) : (
        <p className="player-o">
          Next Player: <span>{player}</span>
        </p>
      )}

      <section id="board">
        {board.map((button, index) => {
          const style = {
            color: button === "X" ? "rgb(163,200, 250)" : "rgb(179,208, 105)",
          };
          return (
            <button
              className="square"
              key={index}
              onClick={() => handleMove(index)}
              style={style}
            >
              {button}
            </button>
          );
        })}
      </section>

      <button id="reset" onClick={handleResetBoard}>
        Reset Game
      </button>
    </section>
  );
}
                `}</pre>
        </details>
        <h4 className="user-stories--h4">User Stories:</h4>
        <ol className="user-stories--list">
          <li className="user-stories--list-text">
            You should create a <code>Board</code> component that renders nine{" "}
            <code>button</code> elements each with a class of{" "}
            <code>square</code> in a 3x3 grid.
          </li>
          <li className="user-stories--list-text">
            Clicking <code>button.square</code> elements should alternate
            between displaying an <code>X</code> then <code>O</code> within the
            element.
          </li>
          <li className="user-stories--list-text">
            Once a player has won the game, clicking on any{" "}
            <code>button.square</code> should not cause any further changes.
          </li>
          <li className="user-stories--list-text">
            You should create a <code>button#reset</code> element that resets
            the game when clicked.
          </li>
          <li className="user-stories--list-text">
            A message should be displayed indicating either <code>X</code> or{" "}
            <code>O</code> as the winner, or neither if the result is a draw.
          </li>
        </ol>
      </section>
    </>
  );
}
