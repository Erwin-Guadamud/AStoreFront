import React from 'react';
import '../estilos/WhatsappButton.css'; // Archivo CSS para estilos del botón

function WhatsappButton() {
  const phoneNumber = '+593997202800'; // Reemplaza con tu número de WhatsApp
  const message = '¡Hola! Me gustaría obtener más información.';

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
    >
      <i className="fab fa-whatsapp"></i>
    </a>
  );
}

export default WhatsappButton;
