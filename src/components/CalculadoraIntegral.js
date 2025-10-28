import React, { useState } from 'react';

function CalculadoraIntegral() {
  const [formData, setFormData] = useState({
    panelW: 400,
    cantidadPaneles: 10,
    precioInversor: 500000,
    precioBateria: 200000,
    cantidadBaterias: 0,
    precioEstructuras: 300000,
    precioInstalacionBase: 200000,
    pesoEnvio: 50,
    tipoTecho: 'teja',
    region: 'rm',
    complejidad: 'media',
    subsidio: 'residencial',
    metodoEnvio: 'estandar',
    garantia: '24',
    planPago: '12',
    tipoPie: 'porcentaje',
    valorPie: 20
  });

  const [resultados, setResultados] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'tipoPie' ? value : (isNaN(value) ? value : parseFloat(value))
    }));
  };

  const calcular = () => {
    const {
      panelW, cantidadPaneles, precioInversor, precioBateria, cantidadBaterias,
      precioEstructuras, precioInstalacionBase, pesoEnvio, tipoTecho, region, complejidad,
      subsidio, metodoEnvio, garantia, planPago, tipoPie, valorPie
    } = formData;

    // Potencia estimada
    const potenciaEstimada = (panelW * cantidadPaneles) / 1000;

    // Subtotal equipos
    const subtotalEquipos = precioInversor + (precioBateria * cantidadBaterias) + precioEstructuras;

    // Recargo techo
    const recargosTecho = { teja: 0.05, zinc: 0.02, hormigon: 0.07 };
    const recargoTecho = subtotalEquipos * recargosTecho[tipoTecho];

    // Subsidio
    const subsidios = { sin: 0, residencial: 0.08, pyme: 0.05 };
    const subsidioValor = (subtotalEquipos + recargoTecho) * subsidios[subsidio];

    // Instalación final
    const complejidades = { baja: 0, media: 0.08, alta: 0.15 };
    const instalacionFinal = precioInstalacionBase * (1 + complejidades[complejidad]);

    // IVA
    const iva = 0.19 * (subtotalEquipos + recargoTecho - subsidioValor + instalacionFinal);

    // Envío
    const basesRegion = { rm: 5000, norte: 9000, sur: 10000, austral: 15000 };
    const baseEnvio = basesRegion[region];
    const costoEnvio = baseEnvio + (pesoEnvio * 700);
    const envioFinal = metodoEnvio === 'expres' ? costoEnvio * 1.2 : costoEnvio;

    // Garantía
    const garantias = { '12': 0.02, '24': 0.04, '36': 0.06 };
    const garantiaValor = subtotalEquipos * garantias[garantia];

    // Total antes de financiar
    const totalAntesFinanciar = subtotalEquipos + recargoTecho - subsidioValor + instalacionFinal + iva + envioFinal + garantiaValor;

    // Financiamiento
    const pie = tipoPie === 'porcentaje' ? totalAntesFinanciar * (valorPie / 100) : valorPie;
    const montoFinanciar = totalAntesFinanciar - pie;
    const tasas = { contado: 0, '6': 0.012, '12': 0.011, '24': 0.01 };
    const tasaMensual = tasas[planPago];
    const nCuotas = planPago === 'contado' ? 1 : parseInt(planPago);
    const interesTotal = montoFinanciar * tasaMensual * nCuotas;
    const cuota = nCuotas > 1 ? (montoFinanciar + interesTotal) / nCuotas : 0;
    const totalFinal = totalAntesFinanciar + interesTotal;

    setResultados({
      potenciaEstimada,
      subtotalEquipos,
      recargoTecho,
      subsidioValor,
      instalacionFinal,
      iva,
      envioFinal,
      garantiaValor,
      totalAntesFinanciar,
      pie,
      interesTotal,
      cuota,
      totalFinal,
      advertencia: potenciaEstimada > 7 && cantidadBaterias === 0 ? 'Recomendado considerar almacenamiento para estabilidad del sistema.' : ''
    });
  };

  const reiniciar = () => {
    setFormData({
      panelW: 400,
      cantidadPaneles: 10,
      precioInversor: 500000,
      precioBateria: 200000,
      cantidadBaterias: 0,
      precioEstructuras: 300000,
      precioInstalacionBase: 200000,
      pesoEnvio: 50,
      tipoTecho: 'teja',
      region: 'rm',
      complejidad: 'media',
      subsidio: 'residencial',
      metodoEnvio: 'estandar',
      garantia: '24',
      planPago: '12',
      tipoPie: 'porcentaje',
      valorPie: 20
    });
    setResultados({});
  };

  return (
    <section id="demo-calculadora" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Calculadora Integral de Sistemas Solares</h2>
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <form>
              <h4>Configuración del Sistema</h4>
              <div className="mb-3">
                <label className="form-label">Potencia del panel (W)</label>
                <input type="number" className="form-control" name="panelW" value={formData.panelW} onChange={handleChange} min="0" />
              </div>
              <div className="mb-3">
                <label className="form-label">Cantidad de paneles</label>
                <input type="number" className="form-control" name="cantidadPaneles" value={formData.cantidadPaneles} onChange={handleChange} min="0" />
              </div>
              <div className="mb-3">
                <label className="form-label">Precio inversor ($)</label>
                <input type="number" className="form-control" name="precioInversor" value={formData.precioInversor} onChange={handleChange} min="0" />
              </div>
              <div className="mb-3">
                <label className="form-label">Precio batería ($)</label>
                <input type="number" className="form-control" name="precioBateria" value={formData.precioBateria} onChange={handleChange} min="0" />
              </div>
              <div className="mb-3">
                <label className="form-label">Cantidad de baterías</label>
                <input type="number" className="form-control" name="cantidadBaterias" value={formData.cantidadBaterias} onChange={handleChange} min="0" />
              </div>
              <div className="mb-3">
                <label className="form-label">Precio estructuras y cableado ($)</label>
                <input type="number" className="form-control" name="precioEstructuras" value={formData.precioEstructuras} onChange={handleChange} min="0" />
              </div>
              <div className="mb-3">
                <label className="form-label">Precio instalación base ($)</label>
                <input type="number" className="form-control" name="precioInstalacionBase" value={formData.precioInstalacionBase} onChange={handleChange} min="0" />
              </div>
              <div className="mb-3">
                <label className="form-label">Peso estimado del envío (kg)</label>
                <input type="number" className="form-control" name="pesoEnvio" value={formData.pesoEnvio} onChange={handleChange} min="0" />
              </div>
              <div className="mb-3">
                <label className="form-label">Tipo de techo</label>
                <select className="form-select" name="tipoTecho" value={formData.tipoTecho} onChange={handleChange}>
                  <option value="teja">Teja/Asfalto (+5%)</option>
                  <option value="zinc">Zinc/Planchas (+2%)</option>
                  <option value="hormigon">Hormigón (+7%)</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Región</label>
                <select className="form-select" name="region" value={formData.region} onChange={handleChange}>
                  <option value="rm">RM ($5.000 base)</option>
                  <option value="norte">Norte ($9.000 base)</option>
                  <option value="sur">Sur ($10.000 base)</option>
                  <option value="austral">Austral ($15.000 base)</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Complejidad de instalación</label>
                <select className="form-select" name="complejidad" value={formData.complejidad} onChange={handleChange}>
                  <option value="baja">Baja (0% adicional)</option>
                  <option value="media">Media (+8%)</option>
                  <option value="alta">Alta (+15%)</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Subsidio referencial</label>
                <select className="form-select" name="subsidio" value={formData.subsidio} onChange={handleChange}>
                  <option value="sin">Sin subsidio</option>
                  <option value="residencial">Residencial (-8%)</option>
                  <option value="pyme">Pyme (-5%)</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Método de envío</label>
                <select className="form-select" name="metodoEnvio" value={formData.metodoEnvio} onChange={handleChange}>
                  <option value="estandar">Estándar (1.00x)</option>
                  <option value="expres">Exprés (1.20x)</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Garantía extendida</label>
                <select className="form-select" name="garantia" value={formData.garantia} onChange={handleChange}>
                  <option value="12">12 meses (+2%)</option>
                  <option value="24">24 meses (+4%)</option>
                  <option value="36">36 meses (+6%)</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Plan de pago</label>
                <select className="form-select" name="planPago" value={formData.planPago} onChange={handleChange}>
                  <option value="contado">Contado (0% tasa)</option>
                  <option value="6">6 cuotas (1.2% mensual)</option>
                  <option value="12">12 cuotas (1.1% mensual)</option>
                  <option value="24">24 cuotas (1.0% mensual)</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Tipo de pie</label>
                <select className="form-select" name="tipoPie" value={formData.tipoPie} onChange={handleChange}>
                  <option value="porcentaje">Porcentaje</option>
                  <option value="monto">Monto fijo</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Valor del pie ({formData.tipoPie === 'porcentaje' ? '%' : '$'})</label>
                <input type="number" className="form-control" name="valorPie" value={formData.valorPie} onChange={handleChange} min="0" />
              </div>
              <button type="button" className="btn btn-primary me-2" onClick={calcular}>Calcular</button>
              <button type="button" className="btn btn-secondary" onClick={reiniciar}>Reiniciar</button>
            </form>
          </div>
          <div className="col-12 col-lg-6">
            <h4>Resumen del Costo</h4>
            {resultados.advertencia && <div className="alert alert-warning">{resultados.advertencia}</div>}
            <table className="table table-striped table-bordered">
              <tbody>
                <tr><td>Potencia estimada</td><td>{resultados.potenciaEstimada?.toFixed(2)} kW</td></tr>
                <tr><td>Subtotal equipos</td><td>${resultados.subtotalEquipos?.toLocaleString()}</td></tr>
                <tr><td>Recargo techo</td><td>${resultados.recargoTecho?.toLocaleString()}</td></tr>
                <tr><td>Subsidio</td><td>${resultados.subsidioValor?.toLocaleString()}</td></tr>
                <tr><td>Instalación final</td><td>${resultados.instalacionFinal?.toLocaleString()}</td></tr>
                <tr><td>IVA</td><td>${resultados.iva?.toLocaleString()}</td></tr>
                <tr><td>Envío</td><td>${resultados.envioFinal?.toLocaleString()}</td></tr>
                <tr><td>Garantía</td><td>${resultados.garantiaValor?.toLocaleString()}</td></tr>
                <tr><td>Total antes de financiar</td><td>${resultados.totalAntesFinanciar?.toLocaleString()}</td></tr>
                <tr><td>Pie</td><td>${resultados.pie?.toLocaleString()}</td></tr>
                <tr><td>Interés total</td><td>${resultados.interesTotal?.toLocaleString()}</td></tr>
                <tr><td>Cuota mensual</td><td>${resultados.cuota?.toLocaleString()}</td></tr>
                <tr><td>Total final</td><td>${resultados.totalFinal?.toLocaleString()}</td></tr>
              </tbody>
            </table>
            <button className="btn btn-info mt-3">Copiar resumen</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CalculadoraIntegral;
