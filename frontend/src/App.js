// src/App.js

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.js';
import Footer from './components/Footer.js';
import Home from './pages/Home.js';
import Login from './pages/Login.js';
import Favorites from './pages/Favorites.js';

function App() {
  return React.createElement(
    'div',
    { className: 'min-h-screen bg-gray-100 text-gray-800 flex flex-col' },
    React.createElement(Header),
    React.createElement(
      'main',
      { className: 'p-8 flex-grow' },
      React.createElement(
        Routes,
        null,
        React.createElement(Route, { path: '/', element: React.createElement(Home) }),
        React.createElement(Route, { path: '/login', element: React.createElement(Login) }),
        React.createElement(Route, { path: '/favorites', element: React.createElement(Favorites) })
      )
    ),
    React.createElement(Footer)
  );
}

export default App;