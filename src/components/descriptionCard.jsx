import React, { useState } from 'react';

function DescCard(descProps) {

    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const handleValidate = () => {
        const trimmedEmail = email.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!trimmedEmail) {
            setError('Please enter an email address.');
        } else if (!emailPattern.test(trimmedEmail)) {
            setError('Please enter a valid email address.');
        } else {
            setError(''); // Clear the warning if valid
            alert('Valid email!'); // Proceed with your form logic here
        }
    };

    return (
        <div className={`intro-sec ${descProps.extraClassName || ""}`}>
            <img className="illustration" src={descProps.DescImage} alt={descProps.DescImgAlt} />

            <div className="desc2-content">
                <h1 className="heading">{descProps.DescTitle}</h1>
                <p className="text">{descProps.DescContent}</p>
                {descProps.DescContent2 && <p className="text">{descProps.DescContent2}</p>}
                <div className="email-button-container">
                    <div className="email-conatainer">
                    {descProps.showEmailInput && (
                        <input
                            className="email-input"
                            type="email"
                            placeholder="email@example.com"
                            id="emailInput"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    )}
                    {error && (
                        <label htmlFor="emailInput" className="validate-label">{error}</label>
                    )}
                    </div>
                    {descProps.DescButton && (
                        <button className="button" type="button" onClick={handleValidate}>
                            {descProps.DescButton}
                        </button>
                    )}

                    {descProps.DescLink && (
                        <a href="#" className="desc2-link">
                            {descProps.DescLink}
                            {descProps.LinkIcon && (
                                <img className="link-icon default-icon" src={descProps.LinkIcon} alt={descProps.IconAlt || ""} />
                            )}
                            {descProps.WhiteArrowIcon && (
                                <img className="link-icon white-icon" src={descProps.WhiteArrowIcon} alt={descProps.IconAlt || ""} />
                            )}
                        </a>
                    )}

                </div>
            </div>

        </div>
    )
}

export default DescCard;