// src/contexts/AuthContext.js

import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api.js';

const AuthContext = createContext();

const AuthProvider = (props) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      api.defaults.headers.Authorization = `Bearer ${token}`;
      setLoading(true);
      Promise.all([
        api.get('/auth/me'),
        api.get('/favorites')
      ]).then(([userResponse, favoritesResponse]) => {
        setUser(userResponse.data);
        setFavorites(favoritesResponse.data);
      }).catch((err) => {
        console.error("Erro no useEffect, limpando sessão:", err);
        localStorage.removeItem('token');
        setToken(null);
      }).finally(() => {
        setLoading(false);
      });
    } else {
      delete api.defaults.headers.Authorization;
      setUser(null);
      setFavorites([]);
      setLoading(false);
    }
  }, [token]);

  const signIn = async (email, password) => {
    setError('');
    try {
      const response = await api.post('/auth/signin', { email, password });
      const { token: newToken, user: userData } = response.data;
      localStorage.setItem('token', newToken);
      setToken(newToken);
    } catch (err) {
      setError('Credenciais inválidas. Por favor, tente novamente.');
    }
  };

  // A função signUp também só obtém e define o token.
  const signUp = async (email, name, password) => {
    setError('');
    try {
      const response = await api.post('/auth/signup', { email, name, password });
      const { token: newToken } = response.data;
      localStorage.setItem('token', newToken);
      setToken(newToken); // Isso irá disparar o useEffect.
    } catch (err) {
      setError('Erro ao criar conta. O email já pode estar em uso.');
    }
  };

  // O signOut apenas limpa o token, disparando o useEffect para limpar os dados.
  const signOut = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  const addFavorite = async (point) => {
    try {
      const { data: newFavorite } = await api.post('/favorites', {
        name: point.name,
        address: point.formatted_address,
      });
      setFavorites(prev => [...prev, newFavorite]);
    } catch (error) {
      console.error('Erro ao adicionar favorito:', error);
      alert('Não foi possível adicionar o favorito.');
    }
  };

  const removeFavorite = async (favoriteId) => {
    try {
      await api.delete(`/favorites/${favoriteId}`);
      setFavorites(prev => prev.filter(fav => fav.id !== favoriteId));
    } catch (error) {
      console.error('Erro ao remover favorito:', error);
      alert('Não foi possível remover o favorito.');
    }
  };

  const contextValue = {
    isAuthenticated: !!user,
    user, loading, error, favorites,
    addFavorite, removeFavorite,
    signIn, signUp, signOut,
  };

  return React.createElement(AuthContext.Provider, { value: contextValue }, props.children);
};

export { AuthContext, AuthProvider };