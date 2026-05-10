import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const registerStudent = async (data) => {
  try {
    const response = await api.post('/register-student', data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getStudents = async () => {
  try {
    const response = await api.get('/students');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAttendance = async () => {
  try {
    const response = await api.get('/attendance');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const markAttendance = async (name) => {
  try {
    const response = await api.post('/mark-attendance', { name });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default api;
