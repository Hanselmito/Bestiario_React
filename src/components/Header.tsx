import './Header.css';
import logo from '../assets/MH.png';
import { useState } from 'react';

export default function Header() {
    const secciones : string[] = ["Inicio", "Monstruos", "Lugares", "Armas", "Armaduras", "Acerca de"];
    const [menuAbierto, setMenuAbierto] = useState(false);

    const toggleMenu = () => {
      setMenuAbierto(!menuAbierto);
    };

  return (
    <header className="header">
      <div className="header__title-container">
        <img src={logo} alt="logo Bestiario" className="header__logo" />
      <h1 className="header__title">Bestiario</h1>
      </div>
      <button className="header__menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav className={`header__nav ${menuAbierto ? 'header__nav--open' : ''}`}>
        <ul>
          {secciones.map((seccion) => (
            <li key={seccion} onClick={() => setMenuAbierto(false)}>{seccion}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
}