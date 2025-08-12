// src/components/ResultsTable.js

import React from 'react';
import useAuth from '../hooks/useAuth.js';

const ResultsTable = ({ points }) => {
  const { isAuthenticated, favorites, addFavorite, removeFavorite } = useAuth();

  if (!points || points.length === 0) return null;

  const headerCells = [
    React.createElement('th', { key: 'h-local', className: 'py-3 px-6 text-left' }, 'Local'),
    React.createElement('th', { key: 'h-endereco', className: 'py-3 px-6 text-left' }, 'Endereço'),
  ];
  if (isAuthenticated) {
    headerCells.push(React.createElement('th', { key: 'h-acoes', className: 'py-3 px-6 text-center' }, 'Ações'));
  }
  const tableHeader = React.createElement('thead', null, React.createElement('tr', { className: 'bg-gray-200 text-gray-600 uppercase text-sm leading-normal' }, headerCells));

  const tableRows = points.map(point => {
    const isFavorited = favorites.some(fav => fav.address === point.formatted_address);
    const rowCells = [
      React.createElement('td', { key: 'd-local', className: 'py-3 px-6 text-left whitespace-nowrap' }, React.createElement('span', { className: 'font-medium' }, point.name)),
      React.createElement('td', { key: 'd-endereco', className: 'py-3 px-6 text-left' }, point.formatted_address)
    ];

    if (isAuthenticated) {
      const favoriteButton = React.createElement('button', {
        onClick: () => {
          if (isFavorited) {
            const favoriteToRemove = favorites.find(fav => fav.address === point.formatted_address);
            if (favoriteToRemove) removeFavorite(favoriteToRemove.id);
          } else {
            addFavorite(point);
          }
        },
        className: `px-3 py-1 text-sm text-white rounded ${isFavorited ? 'bg-green-500 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`,
      }, isFavorited ? 'Favorito ✔' : 'Favoritar');
      rowCells.push(React.createElement('td', { key: 'd-acoes', className: 'py-3 px-6 text-center' }, favoriteButton));
    }
    return React.createElement('tr', { key: point.place_id, className: 'border-b border-gray-200 hover:bg-gray-100' }, rowCells);
  });
  
  const tableBody = React.createElement('tbody', { className: 'text-gray-600 text-sm font-light' }, tableRows);

  return React.createElement('div', { className: 'mt-8 overflow-x-auto' },
    React.createElement('div', { className: 'w-full' },
      React.createElement('div', { className: 'bg-white shadow-md rounded my-6' },
        React.createElement('table', { className: 'min-w-max w-full table-auto' }, tableHeader, tableBody)
      )
    )
  );
};

export default ResultsTable;