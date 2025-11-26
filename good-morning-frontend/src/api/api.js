// src/api/api.js
import axios from 'axios';

const API_BASE = "/api/submission";

// Create axios instance
export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API functions using axios instance
export async function getSubmissions() {
  const response = await api.get('/');
  return response.data;
}

export async function createSubmission(data) {
  const response = await api.post('/', data);
  return response.data;
}

export async function getSubmissionById(id) {
  const response = await api.get(`/${id}`);
  return response.data;
}

export async function updateSubmission(id, data) {
  const response = await api.put(`/${id}`, data);
  return response.data;
}

export async function deleteSubmission(id) {
  const response = await api.delete(`/${id}`);
  return response.data;
}
