import { faHome, faInfoCircle, faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link, useLocation } from 'react-router-dom';

const Navigation = (): React.JSX.Element => {
  const location = useLocation();

  const isActive = (path: string): string => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav>
      <ul>
        <li>
          <Link to="/" className={isActive('/')}>
            <FontAwesomeIcon icon={faHome} /> Home
          </Link>
        </li>
        <li>
          <Link to="/check-server" className={isActive('/check-server')}>
            <FontAwesomeIcon icon={faSearch} /> Check Server
          </Link>
        </li>
        <li>
          <Link to="/about" className={isActive('/about')}>
            <FontAwesomeIcon icon={faInfoCircle} /> About
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
