import axios from "axios";

const API_URL = import.meta.env.VITE_BACKEND_API_URL + "/api/users";
/**
 * @param{object}
 * @returns{promise<object>}
 */

export const register = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data || error.message;
    console.error("Registration failed:", errorMessage);
    throw errorMessage;
  }
};

export const login = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/login`, userData);
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data || error.message;
    console.error("Login failed:", errorMessage);
    throw errorMessage;
  }
};
