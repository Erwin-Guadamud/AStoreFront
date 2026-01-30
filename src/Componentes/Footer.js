import React from 'react';

function Footer() {
  return (
    <footer className="bg-light text-dark pt-4 pb-2 mt-5" style={{ fontSize: '0.9rem' }}>
      <div className="container">
        <div className="row">
          {/* Detalles de la boutique */}
          <div className="col-md-6">
            <h5 className="mb-3">Ashley Boutique</h5>
            <p>
              <i className="fas fa-map-marker-alt me-2"></i> Manta, Ecuador
            </p>
            <p>
              <i className="fas fa-phone-alt me-2"></i> 0997202800
            </p>
            <p>
              <i className="fas fa-envelope me-2"></i> ashley_boutique1@gmail.com
            </p>
            <p>
              <i className="fas fa-clock me-2"></i> Lunes a Viernes: 9h30 a 19h00
              <br />
              Sábados y feriados: 09h30 a 17h30
              <br />
              Domingos: cerrados
            </p>
          </div>

          {/* Links y redes sociales */}
          <div className="col-md-6 text-md-end">
  <div className="mt-3">
    {/* Botones de redes sociales */}
    <a
      href="https://www.facebook.com/BoutiqueAshleyBebe?mibextid=LQQJ4d" // URL de la página de Facebook
      target="_blank" // Abre en una nueva pestaña
      rel="noopener noreferrer" // Buenas prácticas de seguridad
      className="text-dark me-3"
      style={{
        fontSize: '1.5rem', // Tamaño más grande
        color: '#4267B2', // Color característico de Facebook
        padding: '10px',
      }}
    >
      <i className="fab fa-facebook-f"></i>
    </a>
    <a
      href="https://www.instagram.com/tu-pagina-de-instagram" // URL de la página de Instagram
      target="_blank"
      rel="noopener noreferrer"
      className="text-dark me-3"
      style={{
        fontSize: '1.5rem',
        color: '#C13584', // Color característico de Instagram
        padding: '10px',
      }}
    >
      <i className="fab fa-instagram"></i>
    </a>
    <a
      href="https://www.tiktok.com/@tu-cuenta-de-tiktok" // URL de la página de TikTok
      target="_blank"
      rel="noopener noreferrer"
      className="text-dark"
      style={{
        fontSize: '1.5rem',
        color: '#000', // Color característico de TikTok
        padding: '10px',
      }}
    >
      <i className="fab fa-tiktok"></i>
    </a>
  </div>
</div>

        </div>

        <hr className="mt-4" />
        <div className="text-center">
          <p className="mb-0">Ashley Boutique. Sitio web desarrollado por Guadamud Moreira Erwin Steven.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
