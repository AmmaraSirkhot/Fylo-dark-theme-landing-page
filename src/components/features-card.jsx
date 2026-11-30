import React from "react";

function FeaturesCard(props) {
    return (
        <div className="features-card">
            <img src={props.IconImg} alt={props.ImgAlt} />
            <h2>{props.Title}</h2>
            <p>{props.Content}</p>
        </div>
    );
}

export default FeaturesCard;