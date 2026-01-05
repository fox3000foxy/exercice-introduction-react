import { faChartBar, faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';

const Home = (): React.JSX.Element => {
  return (
    <div className="container">
      <h1>Minecraft Server Status Checker</h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Check the status of any Minecraft server in real-time!
      </p>

      <div className="grid">
        <div className="card">
          <h3><FontAwesomeIcon icon={faSearch} /> Check Server Status</h3>
          <p style={{ color: 'var(--text-secondary)', margin: '1rem 0' }}>
            Enter any Minecraft server address to check if it's online, see player counts, 
            version information, and more.
          </p>
          <Link to="/check-server">
            <button>Check a Server</button>
          </Link>
        </div>

        <div className="card">
          <h3><FontAwesomeIcon icon={faChartBar} /> Server Information</h3>
          <p style={{ color: 'var(--text-secondary)', margin: '1rem 0' }}>
            Get detailed information including:
          </p>
          <ul style={{ marginLeft: '1.5rem', color: 'var(--text-secondary)' }}>
            <li>Online/Offline status</li>
            <li>Player count</li>
            <li>Server version</li>
            <li>Message of the Day (MOTD)</li>
            <li>Server icon</li>
          </ul>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2>Popular Servers to Try</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <Link to="/check-server" state={{ serverAddress: 'mc.hypixel.net' }} style={{ textDecoration: 'none' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#3d3d3d', borderRadius: '4px', cursor: 'pointer', transition: 'background-color 0.3s' }}>
              <strong style={{ color: 'var(--text-color)' }}>Hypixel</strong>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>mc.hypixel.net</p>
            </div>
          </Link>
          <Link to="/check-server" state={{ serverAddress: 'us.mineplex.com' }} style={{ textDecoration: 'none' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#3d3d3d', borderRadius: '4px', cursor: 'pointer', transition: 'background-color 0.3s' }}>
              <strong style={{ color: 'var(--text-color)' }}>Mineplex</strong>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>us.mineplex.com</p>
            </div>
          </Link>
          <Link to="/check-server" state={{ serverAddress: 'play.cubecraft.net' }} style={{ textDecoration: 'none' }}>
            <div style={{ padding: '0.5rem', backgroundColor: '#3d3d3d', borderRadius: '4px', cursor: 'pointer', transition: 'background-color 0.3s' }}>
              <strong style={{ color: 'var(--text-color)' }}>CubeCraft</strong>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>play.cubecraft.net</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
