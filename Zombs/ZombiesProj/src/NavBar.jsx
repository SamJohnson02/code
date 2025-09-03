import React from 'react';
import { Link } from 'react-router-dom';
import "./index.css"

function NavBar() {
  return (
    <div className='topp'>
      <nav className='navbar'>
          <h3 className='homebtn'><a href='/'>Home</a></h3>
          <div className="dropdown">
            <h3 className="dropbtn">CoDs</h3>
            <div className="dropdown-content">
              <a className="WaW" href="#">World at War</a>
              <a href="#">BO1</a>
              <a href="#">BO2</a>
              <a href="/bo3">BO3</a>
              <a href="/bo4">BO4</a>
              <a href="#">Advanced Warfare</a>
              <a href="#">Infinite Warfare</a>
              <a href="#">World War II</a>
              <a href="#">Black Ops Cold War</a>
              <a href="#">Vanguard</a>
            </div>
          </div>
      </nav>
      <div className="title-container">
        <h1 className='title'><a href="/">Zeaster Egg</a></h1>
      </div>
    </div>
  );
}

export default NavBar;