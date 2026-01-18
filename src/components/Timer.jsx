import React from "react";

function Timer({seconds}) {
    function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${m}:${s.toString().padStart(2,'0')}`;
    }

    return (
        <div id="timer">Время: {formatTime(seconds)}</div>
    );
}

export default Timer;