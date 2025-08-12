// src/pages/Favorites.js

import React from 'react';
import useAuth from '../hooks/useAuth.js';

const Favorites = () => {
  const { favorites, removeFavorite, loading } = useAuth();

  if (loading) {
    return React.createElement('p', { className: 'text-center text-lg' }, 'Carregando...');
  }

  const favoriteItems = favorites.length > 0
    ? favorites.map(fav => {
        return React.createElement(
          'div',
          { key: fav.id, className: 'bg-white p-6 rounded-lg shadow-md flex justify-between items-center' },
          React.createElement(
            'div',
            null,
            React.createElement('h3', { className: 'text-xl font-bold text-gray-800' }, fav.name),
            React.createElement('p', { className: 'text-gray-600' }, fav.address)
          ),
          React.createElement(
            'button',
            {
              onClick: () => removeFavorite(fav.id),
              className: 'px-4 py-2 text-sm text-white bg-red-600 rounded hover:bg-red-700'
            },
            'Remover'
          )
        );
      })
    : React.createElement('p', { className: 'text-center text-gray-500 mt-8' }, 'Você ainda não adicionou nenhum favorito.');

  return React.createElement(
    'div',
    { className: 'container mx-auto px-4' },
    React.createElement('h1', { className: 'text-4xl font-bold text-center my-8 text-gray-800' }, 'Meus Locais Favoritos'),
    React.createElement('div', { className: 'space-y-4' }, favoriteItems)
  );
};

export default Favorites;