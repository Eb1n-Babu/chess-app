import React from 'react';
import Chessboard from './components/Chessboard.jsx';
import './index.css';

function App() {
    return (
        <div className="app-container">
            <h1>♟️ React + Vite Chess</h1>
            <Chessboard />
        </div>
    );
}

export default App;
