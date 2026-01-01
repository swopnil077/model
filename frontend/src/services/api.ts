import axios from 'axios';
import { HouseSpecs, HouseResult } from '../types/house';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const houseApi = {
  findSimilarHouses: async (specs: HouseSpecs, limit: number = 5): Promise<HouseResult[]> => {
    const response = await api.post(`/find-houses?limit=${limit}`, specs);
    return response.data;
  },

  getAllHouses: async (): Promise<any[]> => {
    const response = await api.get('/houses');
    return response.data;
  },

  healthCheck: async (): Promise<{ status: string; model_loaded: boolean }> => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;