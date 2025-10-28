import React from 'react';
import logo from '../logo.svg';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        <a className="navbar-brand" href="#inicio">HelioAndes Energía</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#inicio">Inicio</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#servicios">Servicios</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#soluciones">Soluciones</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#demo-calculadora">DEMO</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#planes">Planes</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#testimonios">Testimonios</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#faq">FAQ</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contacto">Contacto</a>
            </li>
          </ul>
        </div>
        <img src={logo} className="ms-3" alt="logo" style={{ height: '40px' }} />
      </div>
    </nav>
  );
}

export default Navbar;
