import { ServerCardProps } from '../types';

const ServerCard = ({ server, onRemove }: ServerCardProps): React.JSX.Element => {
  const { address, name, online, players, version, motd, icon } = server;

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {icon && (
          <img 
            src={icon} 
            alt="Server Icon" 
            style={{ width: '64px', height: '64px', borderRadius: '4px' }}
          />
        )}
        <div style={{ flex: 1 }}>
          <h3>{name || address}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{address}</p>
        </div>
        <span className={`status ${online ? 'online' : 'offline'}`}>
          {online ? 'Online' : 'Offline'}
        </span>
      </div>
      
      {online && (
        <div style={{ marginTop: '1rem' }}>
          <div className="server-info">
            <strong>Players:</strong>
            <span>{players?.online || 0} / {players?.max || 0}</span>
          </div>
          {version && (
            <div className="server-info">
              <strong>Version:</strong>
              <span>{version}</span>
            </div>
          )}
          {motd?.clean && (
            <div style={{ marginTop: '0.5rem' }}>
              <strong style={{ color: 'var(--text-secondary)' }}>MOTD:</strong>
              <p style={{ marginTop: '0.25rem', fontStyle: 'italic' }}>
                {motd.clean}
              </p>
            </div>
          )}
        </div>
      )}

      {onRemove && server.id !== undefined && (
        <button 
          onClick={() => onRemove(server.id!)} 
          style={{ marginTop: '1rem', backgroundColor: 'var(--danger-color)' }}
        >
          Remove from Favorites
        </button>
      )}
    </div>
  );
};

export default ServerCard;
