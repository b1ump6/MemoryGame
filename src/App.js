import React from "react";
import './App.css';
import Control from './components/Control';
import useStatus from "./hooks/Status";

function App() {
  const {
    started, setStarted, 
    paused, setPaused, 
    seconds, setSeconds, 
    moves, setMoves, 
    pairs, setPairs,
    firstCard, setFirstCard,
    secondCard, setSecondCard,
    resetStatus
  } = useStatus();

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
