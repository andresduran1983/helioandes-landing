import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-4">
      <div className="container text-center">
        <p>&copy; {currentYear} HelioAndes Energía. Todos los derechos reservados.</p>
        <div>
          <a href="/politica-privacidad" className="text-light me-3">Política de Privacidad</a>
          <a href="/terminos-servicio" className="text-light me-3">Términos de Servicio</a>
          <a href="/contacto" className="text-light">Contacto</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
