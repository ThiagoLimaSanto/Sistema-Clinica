import api from "../utils/api";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useFlashMessage from "./useFlashMessage";

export default function useAuth() {
  const { setFlashMessage } = useFlashMessage();
  const [authenticated, setAuthenticated] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function verifyToken() {
      setLoading(true);
      try {
        const { data } = await api.get("/usuario/checkuser");
        setUser(data);
        setAuthenticated(true);
      } catch (error) {
        console.log(error);
        setUser(null);
        setAuthenticated(false);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    }
    verifyToken();
  }, []);

  async function login(userDTO) {
    let msgText = "Login realizado com sucesso!";
    let msgType = "success";
    setLoading(true);
    try {
      const { data } = await api.post("/usuario/login", userDTO);
      setUser(data.usuario);
      setAuthenticated(true);
      RedirecionarPagina(data.usuario.role);
    } catch (error) {
      msgText = error.response.data.message;
      msgType = "error";
    } finally {
      setFlashMessage(msgText, msgType);
      setLoading(false);
    }
  }

  function RedirecionarPagina(role) {
    navigate(`/dashboard/${role}`);
  }

  async function logout() {
    const msgText = "Saiu";
    const msgType = "success";
    try {
      await api.get("/usuario/logout");
      setAuthenticated(false);
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.error(error);
    } finally {
      setFlashMessage(msgText, msgType);
    }
  }

  return {
    authenticated,
    login,
    logout,
    user,
    loading,
  };
}
