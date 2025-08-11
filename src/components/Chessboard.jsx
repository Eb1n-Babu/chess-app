import React, { useState } from 'react';
import { Chess } from 'chess.js';
import Square from './Square';
import './styles/Chessboard.css';

const Chessboard = () => {
    const [game, setGame] = useState(new Chess());
    const [selectedSquare, setSelectedSquare] = useState(null);

    const board = game.board();

    const toAlgebraic = (row, col) => {
        const file = 'abcdefgh'[col];
        const rank = 8 - row;
        return `${file}${rank}`;
    };

    const handleClick = (row, col) => {
        const square = toAlgebraic(row, col);
        const clickedPiece = game.get(square);

        if (!selectedSquare) {
            if (clickedPiece && clickedPiece.color === game.turn()) {
                setSelectedSquare(square);
            }
            return;
        }

        if (clickedPiece && clickedPiece.color === game.turn()) {
            setSelectedSquare(square);
            return;
        }

        const move = game.move({ from: selectedSquare, to: square });
        if (move) {
            setSelectedSquare(null);
        } else {
            setSelectedSquare(null);
        }
    };

    const handleRestart = () => {
        if (window.confirm('Restart the game?')) {
            setGame(new Chess());
            setSelectedSquare(null);
        }
    };

    return (
        <div className="game-container">
            <h2>♟️ React Chess</h2>
            <button className="restart-button" onClick={handleRestart}>🔄 Restart Game</button>
            <div className="chessboard">
                {board.map((row, rowIndex) =>
                    row.map((square, colIndex) => {
                        const algebraic = toAlgebraic(rowIndex, colIndex);
                        const isSelected = selectedSquare === algebraic;
                        const isLight = (rowIndex + colIndex) % 2 === 0;

                        return (
                            <Square
                                key={algebraic}
                                piece={square}
                                isLight={isLight}
                                isSelected={isSelected}
                                onClick={() => handleClick(rowIndex, colIndex)}
                            />
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default Chessboard;