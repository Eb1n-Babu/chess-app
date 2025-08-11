import React from 'react';
import './styles/Chessboard.css';

const Square = ({ piece, isLight, isSelected, onClick }) => {
    const classes = `square ${isLight ? 'light' : 'dark'} ${isSelected ? 'selected' : ''}`;

    const getImageSrc = (piece) => {
        if (!piece) return null;
        const prefix = piece.color === 'w' ? 'w' : 'b';
        const type = piece.type.toUpperCase();
        return `/pieces/${prefix}${type}.svg`;
    };

    return (
        <div className={classes} onClick={onClick}>
            {piece && (
                <img
                    src={getImageSrc(piece)}
                    alt={`${piece.color}${piece.type}`}
                    className="piece"
                />
            )}
        </div>
    );
};

export default Square;