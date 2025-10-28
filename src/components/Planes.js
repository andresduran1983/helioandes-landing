import React from 'react';

function Planes() {
  return (
    <section id="planes" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Nuestros Planes</h2>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <div className="col">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title"><i class="fa-solid fa-star"></i> Básico</h5>
                <ul className="list-unstyled">
                  <li>✓ Instalación estándar</li>
                  <li>✓ Garantía 12 meses</li>
                  <li>✓ Monitoreo básico</li>
                  <li>✓ Soporte técnico</li>
                </ul>
                <button className="btn btn-primary">Solicitar evaluación</button>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i> Optimizado</h5>
                <ul className="list-unstyled">
                  <li>✓ Instalación premium</li>
                  <li>✓ Garantía 24 meses</li>
                  <li>✓ Monitoreo avanzado</li>
                  <li>✓ Mantenimiento anual</li>
                  <li>✓ Optimización energética</li>
                </ul>
                <button className="btn btn-primary">Solicitar evaluación</button>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i> Autónomo</h5>
                <ul className="list-unstyled">
                  <li>✓ Sistema off-grid completo</li>
                  <li>✓ Baterías de alta capacidad</li>
                  <li>✓ Garantía 36 meses</li>
                  <li>✓ Monitoreo 24/7</li>
                  <li>✓ Mantenimiento preventivo</li>
                  <li>✓ Backup de emergencia</li>
                </ul>
                <button className="btn btn-primary">Solicitar evaluación</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Planes;
