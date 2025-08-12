// src/components/Header.js

import React from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import logoImg from '../assets/Logo.png';

const Header = () => {
  const { isAuthenticated, user, signOut } = useAuth();
  const navLinkClasses = 'text-lg font-medium text-gray-600 hover:text-blue-600 transition-colors';
  const navItems = [];

  navItems.push(React.createElement(Link, { key: 'home', to: '/', className: navLinkClasses }, 'Home'));

  if (isAuthenticated) {
    navItems.push(React.createElement(Link, { key: 'favorites', to: '/favorites', className: navLinkClasses }, 'Favoritos'));
    navItems.push(React.createElement('span', { key: 'user', className: 'text-lg text-gray-800' }, `Olá, ${user.name}!`));
    navItems.push(React.createElement('button', { key: 'signout', onClick: signOut, className: `${navLinkClasses} bg-blue-100 px-3 py-1 rounded-md` }, 'Sair'));
  } else {
    navItems.push(React.createElement(Link, { key: 'login', to: '/login', className: navLinkClasses }, 'Login'));
  }

  // Cria o elemento da logo
  const logoElement = React.createElement(
    'img',
    {
      src: logoImg,
      alt: 'ReNova TI Logo',
      className: 'h-12 w-auto' // Ajuste a altura conforme necessário
    }
  );

  return React.createElement(
    'header', { className: 'bg-white shadow-md' },
    React.createElement(
      'nav', { className: 'container mx-auto px-6 py-4 flex justify-between items-center' },
      // Usa a logo dentro do Link para a página inicial
      React.createElement(Link, { to: '/' }, logoElement),
      React.createElement('div', { className: 'flex items-center space-x-8' }, navItems)
    )
  );
};

export default Header;