import React, { useState } from 'react';
import './App.css';
import './index.css';

const App: React.FC = () => {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const handleClick = (index: number) => {
    if (board[index] || calculateWinner(board) || isDraw(board)) return;

    const newBoard = board.slice();
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const calculateWinner = (squares: (string | null)[]): string | null => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (const line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const isDraw = (squares: (string | null)[]): boolean => {
    return squares.every(square => square !== null) && !calculateWinner(squares);
  };

  const handleRestart = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const winner = calculateWinner(board);
  const draw = isDraw(board);
  const status = winner
      ? `Winner: ${winner}`
      : draw
          ? 'Draw!'
          : `Next player: ${isXNext ? 'X' : 'O'}`;

  return (
      <div className="app-root">
        <div className="game">
          <div className="game-header">
            <div className="header-left">
              <div className="title">Tic-Tac-Toe</div>
              <div className="status">{status}</div>
            </div>

            <button
                className="restart-button icon-restart"
                onClick={handleRestart}
                aria-label="Restart game"
                title="Restart"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M21 12a9 9 0 10-3.37 6.66" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 3v6h-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="board">
            {board.map((value, index) => (
                <button
                    key={index}
                    className="square"
                    onClick={() => handleClick(index)}
                    disabled={!!value || !!winner || draw}
                    aria-label={`Cell ${index + 1}`}
                >
                  {value}
                </button>
            ))}
          </div>
        </div>
      </div>
  );
};

export default App;
