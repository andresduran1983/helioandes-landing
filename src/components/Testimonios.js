import React from 'react';

function Testimonios() {
  return (
    <section id="testimonios" className="bg-light py-5">
      <div className="container">
        <h2 className="text-center mb-4">Testimonios</h2>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <div className="col">
            <div className="card h-100">
              <div className="card-body">
                <p className="card-text"><i class="fa-solid fa-user"></i>"Excelente servicio, la instalación fue rápida y profesional. Ya veo el ahorro en mi factura eléctrica."</p>
                <footer className="blockquote-footer">Juanin Juan Jarry, Santiago</footer>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              <div className="card-body">
                <p className="card-text"><i class="fa-solid fa-user"></i>"Para mi pyme fue una inversión inteligente. Los paneles solares han reducido nuestros costos operativos significativamente."</p>
                <footer className="blockquote-footer">Juan Carlos Bodoque, Viña del Mar</footer>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              <div className="card-body">
                <p className="card-text"><i class="fa-solid fa-user"></i>"El sistema off-grid nos dio la independencia energética que necesitábamos en nuestra casa de campo."</p>
                <footer className="blockquote-footer">Tulio Tribiño, Pichilemu</footer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonios;
