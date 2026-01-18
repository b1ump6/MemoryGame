import React from "react";

function Card({handleClickCard, symbol, flipped}) {
    return (
        <div 
            className={`card ${flipped ? "flipped" : ''}`}
            onClick={handleClickCard}
        >
            <div className="card-inner">
                <div className="card-front">{symbol}</div>
                <div className="card-back"></div>
            </div>
        </div>
    )
}

export default Card