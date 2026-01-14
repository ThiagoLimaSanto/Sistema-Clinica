import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { Context } from '../context/UserContext';

const PrivateRoutes = () => {
  const { authenticated, loading } = useContext(Context);

  if (loading) {
    return <p>Carregando...</p>;
  }

  return authenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoutes;