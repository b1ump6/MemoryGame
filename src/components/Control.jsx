import React from "react";

function Control({handleClickStart, handleClickReset, handleClickPause, paused}) {
    return (
        <div id="control">
            <button onClick={handleClickStart}>Начать</button>
            <button onClick={handleClickReset} >Сбросить</button>
            <button onClick={handleClickPause}>
                {paused ? 'Продолжить' : 'Пауза'}
            </button>
        </div>
    )
}

export default Control