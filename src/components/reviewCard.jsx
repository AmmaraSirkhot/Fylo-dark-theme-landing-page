import React from "react";

function ReviewCard(reviewProps) {
    return (
        <div className="review-card">
            <p>{reviewProps.Review}</p>
            <div className="user-info">
                <img className="profile-img" src={reviewProps.UserImg} alt={reviewProps.UserAltImg} />
                <div className="name-role">
                    <h3>{reviewProps.UserName}</h3>
                    <p>{reviewProps.UserRole}</p>
                </div>
            </div>

        </div>
    )
}

export default ReviewCard;