import React from 'react';

function Servicios() {
  return (
    <section id="servicios" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Nuestros Servicios</h2>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <div className="col">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title"><i class="fa-solid fa-bolt"></i>Estudio Energético</h5>
                <p className="card-text">Evaluación detallada de tu consumo y potencial solar para una instalación óptima.</p>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title"><i class="fa-solid fa-screwdriver-wrench"></i> Instalación Certificada SEC</h5>
                <p className="card-text">Instalaciones realizadas por técnicos certificados con garantías de calidad.</p>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title"><i class="fa-solid fa-file-waveform"></i> Monitoreo y Mantención</h5>
                <p className="card-text">Seguimiento continuo del rendimiento y servicios de mantenimiento preventivo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Servicios;
