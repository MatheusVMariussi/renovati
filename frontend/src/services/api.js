// src/services/api.js

import axios from 'axios';

const api = axios.create({
  // Acessa a variável de ambiente definida no .env
  baseURL: import.meta.env.VITE_API_URL,
});

export default api;