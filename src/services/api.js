import axios from 'axios';

const API_BASE_URL = 'https://api.mcstatus.io/v2/status/java';

// Service for fetching Minecraft server status
export const mcServerAPI = {
  // GET: Fetch server status
  getServerStatus: async (serverAddress) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/${serverAddress}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching server status:', error);
      throw error;
    }
  },
};
