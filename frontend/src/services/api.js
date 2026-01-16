import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

export const predictEmploymentFormality = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/predict`, formData);
    return response.data;
  } catch (error) {
    console.error("API Service Error:", error);
    throw new Error("Unable to connect to the prediction service.");
  }
};