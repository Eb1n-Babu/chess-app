import React, { useState } from 'react';
import { Chess } from 'chess.js';
import Square from './Square';
import './styles/Chessboard.css';

const chess = new Chess();

const Chessboard = () => {
    const [board, setBoard] = useState(chess.board());
    const [selectedSquare, setSelectedSquare] = useState(null);

    const toAlgebraic = (row, col) => {
        const file = 'abcdefgh'[col];
        const rank = 8 - row;
        return `${file}${rank}`;
    };

    const handleClick = (row, col) => {
        const square = toAlgebraic(row, col);
        const clickedPiece = chess.get(square);

        if (!selectedSquare) {
            if (clickedPiece && clickedPiece.color === chess.turn()) {
                setSelectedSquare(square);
            }
            return;
        }

        if (clickedPiece && clickedPiece.color === chess.turn()) {
            setSelectedSquare(square);
            return;
        }

        const move = chess.move({ from: selectedSquare, to: square });
        if (move) {
            setBoard(chess.board());
        }
        setSelectedSquare(null);
    };

    return (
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
    );
};

export default Chessboard;