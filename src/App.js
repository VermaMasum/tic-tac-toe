import React, { useState, useEffect } from "react";
import "./App.css"; // Importing the CSS file

const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);

  // Function to handle click on each square
  const handleClick = (index) => {
    const boardCopy = [...board];
    if (winner || boardCopy[index]) return; // Don't allow click if there's already a winner or square filled
    boardCopy[index] = isXNext ? "X" : "O";
    setBoard(boardCopy);
    setIsXNext(!isXNext);
  };

  // Function to check for a winner
  const checkWinner = () => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a]);
        return;
      }
    }
  };

  // Function to check if the game is a draw
  const checkDraw = () => {
    return board.every((cell) => cell !== null); // All cells filled
  };

  // Effect hook to check winner and draw whenever the board is updated
  useEffect(() => {
    checkWinner(); // Check if there's a winner

    // Check if the game is a draw
    if (!winner && checkDraw()) {
      setWinner("Draw"); // Set the winner to 'Draw' if the board is full and there's no winner
    }
  }, [board, winner]);

  const renderSquare = (index) => {
    const value = board[index];
    return (
      <button className={`square ${value}`} onClick={() => handleClick(index)}>
        {value}
      </button>
    );
  };

  return (
    <div className="game-container">
      <h1>Tic Tac Toe</h1>
      <div className="game-board">
        {board.map((_, index) => renderSquare(index))}
      </div>
      {winner && (
        <div className="winner">
          {winner === "Draw" ? "It's a Draw!" : `Winner: ${winner}`}
        </div>
      )}
      {!winner && (
        <div className="turn">Next Player: {isXNext ? "X" : "O"}</div>
      )}
      <button
        className="reset"
        onClick={() => {
          setBoard(Array(9).fill(null));
          setWinner(null);
          setIsXNext(true);
        }}
      >
        Reset Game
      </button>
    </div>
  );
};

export default App;
