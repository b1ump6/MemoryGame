import React, {useEffect, useState} from "react";
import './App.css';
import Control from './components/Control';
import Card from './components/Card'
import useStatus from "./hooks/Status";
import Timer from "./components/Timer";
import Modal from "./components/Modal";

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function App() {
  const cardsSymbols = ['🍎', '🍌', '🍇', '🍓', '🍉', '🍒', '🥝', '🍑'];
  const [cards, setCards] = React.useState([]);

  const {
    started, setStarted, 
    paused, setPaused, 
    seconds, setSeconds, 
    moves, setMoves, 
    pairs, setPairs,
    firstCard, setFirstCard,
    secondCard, setSecondCard,
    finished, setFinished,
    resetStatus
  } = useStatus();

  const [isModalOpen, setIsModalOpen] = useState(false);

  function startGame() {
    if (started) return;
    resetStatus();
    setStarted(true);
    setCards(shuffle([...cardsSymbols, ...cardsSymbols]));
  }

  function resetGame() {
    resetStatus();
  }
  
  function pauseGame() {
    if (!started || finished) return;
    !paused ? setPaused(true) : setPaused(false);
  }

  function flipCard(cardIndex) {
    let symbol = cards[cardIndex];
    if (!started || paused || pairs.includes(cardIndex)) return;
    if (!firstCard) {
      setFirstCard({index: cardIndex, symbol: symbol});
    }
    else if (!secondCard && firstCard.index !== cardIndex) {
      setSecondCard({index: cardIndex, symbol: symbol});
      setMoves(move => move + 1);

      if (firstCard.symbol === symbol) {
        setPairs(match => [
          ...match, firstCard.index, cardIndex
        ]);
        setFirstCard(null);
        setSecondCard(null);
      }
    else {
      setTimeout(() => {
        setFirstCard(null);
        setSecondCard(null);
      }, 1000);
    }
    }
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  useEffect(() => {
    let timer;
    if (started && !paused) {
      timer = setInterval(() => {
        setSeconds(sec => sec + 1);
      }, 1000)
    }
    return () => clearInterval(timer);
  }, [started, paused, setSeconds])

  useEffect(() => {
    if (pairs.length === cardsSymbols.length * 2) {
      setIsModalOpen(true);
      setPaused(true);
      setFinished(true);
    }
  }, [pairs, cardsSymbols.length, setIsModalOpen, setPaused, setFinished])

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
        <Timer seconds={seconds} />
        <div id="moves">Ходы: {moves}</div>
      </div>
      <div id="board">
        {cards.map((symbol, index) => {
          const isFlipped = 
            firstCard?.index === index ||
            secondCard?.index === index ||
            pairs.includes(index);
          return (
            <Card 
              key={index} 
              handleClickCard={() => flipCard(index)}
              symbol={symbol}
              flipped={isFlipped}
            />)
        })}
      </div>

      {isModalOpen && 
        <Modal 
          handleCloseModal={closeModal}
        />
      }
    </div>
  );
}

export default App;
