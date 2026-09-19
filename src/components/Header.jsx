import React from "react";
import { Icon } from "./Icon";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Airbnb home">
          <img src="/images/logo.png" />
          <b>airbnb</b>
        </a>
        <button className="search-bar" aria-label="Search stays">
          <span>
            🏡 <b>Anywhere</b>
          </span>
          <i />
          <span>
            <b>Anytime</b>
          </span>
          <i />
          <span className="muted">Add guests</span>
          <em>
            <Icon name="search" size={18} />
          </em>
        </button>
        <nav>
          <button className="host">Become a host</button>
          <button className="round">
            <Icon name="globe" size={20} />
          </button>
          <button className="profile">
            <Icon name="menu" size={20} />
  
          </button>
        </nav>
      </div>
    </header>
  );
}
