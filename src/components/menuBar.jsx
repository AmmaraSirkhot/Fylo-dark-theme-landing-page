import React from "react";

function MenuBar() {
  return (
    // --- menu bar ---
    <div className="menu-bar">
        <a className="logo" href="#" title="Home">
            <img src="images/logo.svg" alt="Fylo Logo" />
        </a>

        <nav>
            <ul className="menu">
                <li className="menu-items"><a href="#features">Features</a></li>
                <li className="menu-items"><a href="#reviews">Team</a></li>
                <li className="menu-items"><a href="#description3">Sign In</a></li>
            </ul>
        </nav>
    </div>
  )
}

export default MenuBar;