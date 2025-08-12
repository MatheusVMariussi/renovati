// src/pages/Home.js

import React, { useState } from 'react';
import api from '../services/api.js';
import Map from '../components/Map.js';
import ResultsTable from '../components/ResultsTable.js';

const Home = () => {
  const [cep, setCep] = useState('');
  const [points, setPoints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (event) => {
    event.preventDefault();
    if (cep.length < 8) {
      setError('Por favor, digite um CEP válido.');
      return;
    }
    setLoading(true);
    setError('');
    setPoints([]);

    try {
      const response = await api.post('/search', { cep });
      if (response.data.length === 0) {
        setError('Nenhum ponto de coleta encontrado para este CEP.');
      }
      setPoints(response.data);
    } catch (err) {
      setError('Erro ao buscar pontos de coleta. Verifique o CEP e tente novamente.');
      console.error(err);
    }
    setLoading(false);
  };

  const form = React.createElement(
    'form',
    { onSubmit: handleSearch, className: 'flex flex-col sm:flex-row gap-3 mb-8' },
    React.createElement('input', {
      type: 'text',
      className: 'flex-grow px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600',
      placeholder: 'Digite seu CEP (apenas números)',
      value: cep,
      onChange: (e) => setCep(e.target.value.replace(/\D/g, ''))
    }),
    React.createElement(
      'button',
      { type: 'submit', className: 'px-8 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-400', disabled: loading },
      loading ? 'Buscando...' : 'Buscar Pontos de Coleta'
    )
  );

  return React.createElement(
    'div',
    { className: 'container mx-auto px-4' },
    React.createElement(
      'div',
      { className: 'text-center my-8' },
      React.createElement('h1', { className: 'text-4xl font-bold text-gray-800' }, 'ReNova TI'),
      React.createElement('p', { className: 'text-lg text-gray-600 mt-2' }, 'Recicle seu lixo eletrônico de forma consciente.')
    ),
    form,
    error && React.createElement('p', { className: 'text-center text-red-600 mb-4' }, error),
    React.createElement(Map, { points: points }),
    React.createElement(ResultsTable, { points: points })
  );
};

export default Home;