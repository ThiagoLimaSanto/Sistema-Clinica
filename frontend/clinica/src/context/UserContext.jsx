import { createContext } from "react";
import useAuth from "../hooks/useAuth";

const Context = createContext();

function UserProvider({ children }) {
  const { authenticated, login, logout, user, loading } = useAuth();

  if (loading) {
    return <p>Carregando sistema...</p>;
  }

  return (
    <Context.Provider value={{ authenticated, login, logout, user, loading }}>
      {children}
    </Context.Provider>
  );
}

export { Context, UserProvider };
