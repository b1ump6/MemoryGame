import {useState} from "react";

function useStatus() {
    const [started, setStarted] = useState(false);
    const [paused, setPaused] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [moves, setMoves] = useState(0);
    const [pairs, setPairs] = useState(0);
    const [firstCard, setFirstCard] = useState(null);
    const [secondCard, setSecondCard] = useState(null);


    function resetStatus() {
        setStarted(false);
        setPaused(false);
        setSeconds(0);
        setMoves(0);
        setPairs(0);
        setFirstCard(null);
        setSecondCard(null);
    }

    return {
        started, setStarted, 
        paused, setPaused, 
        seconds, setSeconds, 
        moves, setMoves, 
        pairs, setPairs,
        firstCard, setFirstCard,
        secondCard, setSecondCard,
        resetStatus
    };
}

export default useStatus;