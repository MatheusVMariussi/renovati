// src/pages/Login.js

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Pega as funções e estados do nosso AuthContext
  const { signIn, signUp, error, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redireciona para a home se o usuário já estiver logado
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);


  const handleSubmit = async (event) => {
    event.preventDefault(); // Impede o recarregamento da página
    if (isLogin) {
      await signIn(email, password);
    } else {
      await signUp(email, name, password);
    }
  };

  // Funções para atualizar o state
  const handleNameChange = (event) => setName(event.target.value);
  const handleEmailChange = (event) => setEmail(event.target.value);
  const handlePasswordChange = (event) => setPassword(event.target.value);

  // Estilos
  const inputStyle = 'w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600';
  const buttonStyle = 'w-full px-6 py-2 mt-4 text-white bg-blue-600 rounded-lg hover:bg-blue-900 disabled:bg-gray-400';

  const formFields = [
    !isLogin && React.createElement(
      'div', { key: 'name-field', className: 'mt-4' },
      React.createElement('label', { className: 'block', htmlFor: 'name' }, 'Nome'),
      React.createElement('input', { type: 'text', placeholder: 'Seu Nome', id: 'name', className: inputStyle, value: name, onChange: handleNameChange })
    ),
    React.createElement(
      'div', { key: 'email-field', className: 'mt-4' },
      React.createElement('label', { className: 'block', htmlFor: 'email' }, 'Email'),
      React.createElement('input', { type: 'email', placeholder: 'seuemail@exemplo.com', id: 'email', className: inputStyle, value: email, onChange: handleEmailChange })
    ),
    React.createElement(
      'div', { key: 'password-field', className: 'mt-4' },
      React.createElement('label', { className: 'block', htmlFor: 'password' }, 'Senha'),
      React.createElement('input', { type: 'password', placeholder: 'Sua Senha', id: 'password', className: inputStyle, value: password, onChange: handlePasswordChange })
    ),
    React.createElement(
      'div', { key: 'submit-button' },
      React.createElement('button', { className: buttonStyle, disabled: loading }, loading ? 'Aguarde...' : (isLogin ? 'Entrar' : 'Cadastrar'))
    )
  ];

  return React.createElement(
    'div', { className: 'flex items-center justify-center' },
    React.createElement(
      'div', { className: 'px-8 py-6 mt-4 text-left bg-white shadow-lg rounded-lg md:w-1/3 lg:w-1/4' },
      React.createElement('h3', { className: 'text-2xl font-bold text-center' }, isLogin ? 'Login' : 'Criar Conta'),
      // Adiciona o handler onSubmit ao formulário
      React.createElement('form', { onSubmit: handleSubmit }, formFields),
      // Mostra a mensagem de erro, se houver
      error && React.createElement('p', { className: 'text-sm text-red-600 mt-3' }, error),
      React.createElement(
        'div', { className: 'mt-6 text-grey-dark' },
        isLogin ? 'Não tem uma conta?' : 'Já possui uma conta?',
        React.createElement('a', { className: 'text-blue-600 hover:underline ml-2 cursor-pointer', onClick: () => setIsLogin(!isLogin) }, isLogin ? 'Crie uma' : 'Faça Login')
      )
    )
  );
};

export default Login;