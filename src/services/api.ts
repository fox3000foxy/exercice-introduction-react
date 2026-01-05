import axios from 'axios';
import { MCStatusAPIResponse } from '../types';

const API_BASE_URL = 'https://api.mcstatus.io/v2/status/java';

// Service for fetching Minecraft server status
export const mcServerAPI = {
  // GET: Fetch server status
  getServerStatus: async (serverAddress: string): Promise<MCStatusAPIResponse> => {
    try {
      const response = await axios.get<MCStatusAPIResponse>(`${API_BASE_URL}/${serverAddress}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching server status:', error);
      throw error;
    }
  },
};
