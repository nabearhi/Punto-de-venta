import axios from 'axios';
import { getAuthHeaders } from './auth';
import { API_BASE_URL } from './baseUrl';


const API_URL = `${API_BASE_URL}/api/devoluciones`;

export const getStatsDevolucionesHoy = () =>
  axios.get(`${API_URL}/stats/hoy`, getAuthHeaders());

export const getDevolucionesHoy = () =>
  axios.get(`${API_URL}/hoy`, getAuthHeaders());

export const getMotivosFrecuentes = () =>
  axios.get(`${API_URL}/motivos/frecuentes`, getAuthHeaders());

export const getUltimoRetiro = () =>
  axios.get(`${API_URL}/ultimo-retiro`, getAuthHeaders());

// CORREGIDO: debe ser /venta/:numero
export const getVentaPorNumero = (numero) =>
  axios.get(`${API_URL}/venta/${encodeURIComponent(numero)}`, getAuthHeaders());

export const registrarDevolucion = (data) =>
  axios.post(API_URL, data, getAuthHeaders());
