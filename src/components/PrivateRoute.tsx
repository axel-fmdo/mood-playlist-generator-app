import { Navigate } from 'react-router-dom';
import { getToken } from '../services/spotify';

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute = ({ children }: PrivateRouteProps) => {
  const token = getToken();
  return token ? <>{children}</> : <Navigate to="/" />;
};

export default PrivateRoute;