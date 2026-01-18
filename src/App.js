import React from "react";
import './App.css';
import Control from './components/Control';
import Card from './components/Card'
import useStatus from "./hooks/Status";

const cardsSymbols = ['🍎', '🍌', '🍇', '🍓', '🍉', '🍒', '🥝', '🍑'];
let cards = [];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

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

  function startGame() {
    resetStatus();
    setStarted(true);
    cards = shuffle([...cardsSymbols, ...cardsSymbols]);
  }

  function resetGame() {
    resetStatus();
  }
  
  function pauseGame() {
    if (!started) return;

    if (!paused) {
      //pause the timer
      setPaused(true);
    }
    else {
      //resume the timer
      setPaused(false);
    }
  }

  return (
    <div>
      <h1>Игра Memory</h1>
      <Control 
        handleClickStart={startGame}
        handleClickReset={resetGame}
        handleClickPause={pauseGame}
        paused={paused}
      />
      <div id="info">
        <div>Время: <span id="timer">00:00</span></div>
        <div>Ходы: <span id="pairs">0</span></div>
      </div>
      <div id="board">
        {cards.map((symbol, index) => {
          return <Card key={index} symbol={symbol} />
        })}
      </div>
    </div>
  );
}

export default App;
