import React from "react";
import './App.css';
import Control from './components/Control';

function App() {
  return (
    <div>
      <h1>Игра Memory</h1>
      <Control />
      <div id="info">
        <div>Время: <span id="timer">00:00</span></div>
        <div>Ходы: <span id="pairs">0</span></div>
      </div>
      <div id="board">
      </div>
    </div>
  );
}

export default App;
