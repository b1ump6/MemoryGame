import React from "react";

function Card({symbol}) {
    return (
        <div className="card" data-symbol={symbol}>
            <div className="card-inner">
                <div className="card-front">{symbol}</div>
                <div className="card-back"></div>
            </div>
        </div>
    )
}

export default Card