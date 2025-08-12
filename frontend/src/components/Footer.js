// src/components/Footer.js

import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return React.createElement(
    'footer',
    { className: 'bg-gray-800 text-white p-4' },
    React.createElement(
      'div',
      { className: 'container mx-auto text-center' },
      React.createElement(
        'p',
        null,
        `© ${currentYear} ReNova TI. Todos os direitos reservados.`
      ),
      React.createElement(
        'p',
        { className: 'text-sm text-gray-400 mt-1' },
        'Conectando você a um futuro mais sustentável.'
      )
    )
  );
};

export default Footer;