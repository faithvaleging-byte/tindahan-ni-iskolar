import axios from 'axios';

const API_URL = 'http://localhost:5000/auth';

export const registerUser = async (userData) => {
  try {
    const res = await axios.post(`${API_URL}/register`, userData);
    return res.data;
  } catch (err) {
    console.error(err.response?.data || err.message);
    return null;
  }
};

export const loginUser = async (userData) => {
  try {
    const res = await axios.post(`${API_URL}/login`, userData);
    return res.data;
  } catch (err) {
    console.error(err.response?.data || err.message);
    return null;
  }
};
