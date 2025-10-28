import React from 'react';
import heroImage from '../assets/images/panelessolares.png';

function Hero() {
  return (
    <section id="inicio" className="hero bg-light py-5">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-6">
            <h1 className="display-4 fw-bold">Energía solar accesible y confiable para tu hogar o pyme</h1>
            <p className="lead">Descubre cómo reducir tus costos energéticos con soluciones fotovoltaicas personalizadas. Calcula tu ahorro con nuestra demo interactiva.</p>
            <div className="d-flex flex-column flex-sm-row gap-2">
              <a href="#demo-calculadora" className="btn btn-primary btn-lg">Ver DEMO</a>
              <a href="/catalogo-helioandes.pdf" className="btn btn-outline-primary btn-lg" download>Descargar Catálogo</a>
            </div>
          </div>
          <div className="col-12 col-md-6">
            <img src={heroImage} alt="Paneles solares" className="img-fluid rounded" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
