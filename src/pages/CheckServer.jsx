import { faLightbulb } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ServerCard from '../components/ServerCard';
import { mcServerAPI } from '../services/api';

const CheckServer = () => {
  const location = useLocation();
  const [serverAddress, setServerAddress] = useState('');
  const [serverData, setServerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (location.state?.serverAddress) {
      setServerAddress(location.state.serverAddress);
      checkServer(location.state.serverAddress);
    }
  }, [location.state]);

  const checkServer = async (address) => {
    if (!address.trim()) {
      setError('Please enter a server address');
      return;
    }

    setLoading(true);
    setError(null);
    setServerData(null);

    try {
      const data = await mcServerAPI.getServerStatus(address);
      setServerData({
        address: address,
        online: data.online,
        players: data.players,
        version: data.version?.name_clean || data.version?.name_raw,
        motd: data.motd,
        icon: data.icon,
      });
    } catch (err) {
      setError('Failed to fetch server status. Please check the address and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckServer = async (e) => {
    e.preventDefault();
    checkServer(serverAddress);
  };

  return (
    <div className="container">
      <h1>Check Server Status</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Enter a Minecraft server address to check its status
      </p>

      <form onSubmit={handleCheckServer} style={{ maxWidth: '600px' }}>
        <label htmlFor="serverAddress">Server Address</label>
        <input
          id="serverAddress"
          type="text"
          value={serverAddress}
          onChange={(e) => setServerAddress(e.target.value)}
          placeholder="e.g., mc.hypixel.net"
        />
        <button type="submit" style={{ marginTop: '1rem', width: '100%' }} disabled={loading}>
          {loading ? 'Checking...' : 'Check Status'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}

      {loading && <LoadingSpinner />}

      {serverData && !loading && (
        <div style={{ marginTop: '2rem' }}>
          <ServerCard server={serverData} />
        </div>
      )}

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3><FontAwesomeIcon icon={faLightbulb} /> Tips</h3>
        <ul style={{ marginLeft: '1.5rem', color: 'var(--text-secondary)' }}>
          <li>Enter the full server address (e.g., play.example.com)</li>
          <li>Don't include the port unless it's non-standard</li>
          <li>Make sure the server is publicly accessible</li>
        </ul>
      </div>
    </div>
  );
};

export default CheckServer;
