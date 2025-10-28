import React from 'react';

function Soluciones() {
  return (
    <section id="soluciones" className="bg-light py-5">
      <div className="container">
        <h2 className="text-center mb-4">Nuestras Soluciones</h2>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <div className="col">
            <div className="card h-100">
              
              <div className="card-body">
                <h5 className="card-title"><i class="fa-solid fa-house"></i> Hogar 3–5 kW</h5>
                <p className="card-text">Ideal para familias que buscan reducir su factura eléctrica y contribuir al medio ambiente.</p>
                <button className="btn btn-primary">Solicitar asesoría</button>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              
              <div className="card-body">
                <h5 className="card-title"><i class="fa-solid fa-shop"></i> Pyme 10–20 kW</h5>
                <p className="card-text">Soluciones escalables para empresas que quieren optimizar costos operativos.</p>
                <button className="btn btn-primary">Solicitar asesoría</button>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card h-100">
              
              <div className="card-body">
                <h5 className="card-title"><i class="fa-solid fa-car-battery"></i> Off-grid con baterías</h5>
                <p className="card-text">Independencia energética completa con almacenamiento para áreas remotas.</p>
                <button className="btn btn-primary">Solicitar asesoría</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Soluciones;
