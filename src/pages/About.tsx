import { faDatabase, faFileAlt, faGamepad, faGlobe, faPalette, faPuzzlePiece, faStar, faSync, faTools } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const About = (): React.JSX.Element => {
  return (
    <div className="container">
      <h1>About This Project</h1>

      <div className="card">
        <h2><FontAwesomeIcon icon={faGamepad} /> Minecraft Server Status Checker</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8' }}>
          This application allows you to check the status of any Minecraft server in real-time. 
          It displays important information such as online/offline status, player counts, 
          server version, and the Message of the Day (MOTD).
        </p>
      </div>

      <div className="card">
        <h2><FontAwesomeIcon icon={faTools} /> Technologies Used</h2>
        <ul style={{ marginLeft: '1.5rem', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          <li><strong>React</strong> - UI library for building the interface</li>
          <li><strong>Vite</strong> - Fast build tool and dev server</li>
          <li><strong>React Router</strong> - Client-side routing for multiple pages</li>
          <li><strong>Axios</strong> - HTTP client for API requests</li>
          <li><strong>mcstatus.io API</strong> - Free API for Minecraft server status</li>
        </ul>
      </div>

      <div className="card">
        <h2><FontAwesomeIcon icon={faStar} /> Features</h2>
        <div className="grid">
          <div style={{ padding: '1rem', backgroundColor: '#3d3d3d', borderRadius: '4px' }}>
            <h3><FontAwesomeIcon icon={faSync} /> Multiple Pages</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Navigate between Home, Check Server, Favorites, and About pages using React Router
            </p>
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#3d3d3d', borderRadius: '4px' }}>
            <h3><FontAwesomeIcon icon={faGlobe} /> API Integration</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              GET requests to fetch server status, POST requests to save favorites (with mock API)
            </p>
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#3d3d3d', borderRadius: '4px' }}>
            <h3><FontAwesomeIcon icon={faPuzzlePiece} /> Reusable Components</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              ServerCard, Navigation, and LoadingSpinner components used across pages
            </p>
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#3d3d3d', borderRadius: '4px' }}>
            <h3><FontAwesomeIcon icon={faPalette} /> Custom Design</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Dark theme with smooth animations and responsive layout
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2><FontAwesomeIcon icon={faFileAlt} /> API Information</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          This project uses the <strong>mcstatus.io</strong> API to fetch Minecraft server 
          information. It's a free, public API that doesn't require authentication.
        </p>
        <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#3d3d3d', borderRadius: '4px' }}>
          <code>GET https://api.mcstatus.io/v2/status/java/[server-address]</code>
        </div>
      </div>

      <div className="card">
        <h2><FontAwesomeIcon icon={faDatabase} /> Local Storage</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Favorite servers are saved to your browser's localStorage, allowing them to persist 
          between sessions. While POST requests are demonstrated using a mock API 
          (jsonplaceholder.typicode.com), the actual favorites are managed locally.
        </p>
      </div>
    </div>
  );
};

export default About;
