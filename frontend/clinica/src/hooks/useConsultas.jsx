import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../utils/api";
import useFlashMessage from "./useFlashMessage";
import { useNavigate } from "react-router-dom";

export function useListarConsultas() {
  return useQuery({
    queryKey: ["consultas", "hoje"],
    queryFn: async () => {
      const res = await api.get("/consulta/listarconsultas");
      return res.data;
    },
  });
}

export function useListarAgendadas() {
  return useQuery({
    queryKey: ["consultas", "agendadas"],
    queryFn: async () => {
      const res = await api.get("/consulta/listaragendas");
      return res.data;
    },
  });
}

export function useListarConsultasPorID(id) {
  return useQuery({
    queryKey: ["consultas", id],
    queryFn: async () => {
      const res = await api.get(`/consulta/listarconsultas/${id}`);
      return res.data;
    },
  });
}
export function useListarConsultasPorPaciente(id) {
  return useQuery({
    queryKey: ["consultas", id],
    queryFn: async () => {
      const res = await api.get(`/consulta/listarconsultasporpaciente/${id}`);
      return res.data;
    },
  });
}

export function useGerarConsulta() {
  const client = useQueryClient();
  const { setFlashMessage } = useFlashMessage();
  const navigate = useNavigate();
  let msgText = "Consulta Agendada com sucesso!";
  let msgType = "success";

  return useMutation({
    mutationFn: async ({ consulta, redirectTo }) => {
      return await api
        .post(`/consulta/gerar`, consulta)
        .then((res) => ({ ...res.data, redirectTo }));
    },

    onSuccess: () => {
      setFlashMessage(msgText, msgType);
      client.invalidateQueries({ queryKey: ["consultas"] });
      navigate(-1)
    },
    onError: (error) => {
      msgText = error?.response?.data?.message;
      msgType = "error";
      setFlashMessage(msgText, msgType);
    },
  });
}

export function useTriagem() {
  const { setFlashMessage } = useFlashMessage();
  const navigate = useNavigate();
  const client = useQueryClient();
  let msgText = "Triagem feita!";
  let msgType = "success";

  return useMutation({
    mutationFn: async ({ id, triagem }) => {
      return await api.patch(`consulta/realizartriagem/${id}`, { triagem });
    },
    onSuccess: () => {
      setFlashMessage(msgText, msgType);
      client.invalidateQueries({ queryKey: ["consultas"] });
      navigate(-1)
    },
    onError: (error) => {
      msgText = error?.response?.data?.message;
      msgType = "error";
      setFlashMessage(msgText, msgType);
    },
  });
}

export function useDeletarConsulta() {
  const { setFlashMessage } = useFlashMessage();
  const client = useQueryClient();
  let msgText = "Consulta deletada com sucesso!";
  let msgType = "success";

  return useMutation({
    mutationFn: async (id) => {
      const token = JSON.parse(localStorage.getItem("token"));
      return await api.patch(`/consulta/cancelar/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },

    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["consultas"] });
    },
    onError: (error) => {
      msgText = error?.response?.data?.message;
      msgType = "error";
      setFlashMessage(msgText, msgType);
    },
  });
}

export function useMudarStatus() {
  const { setFlashMessage } = useFlashMessage();
  const client = useQueryClient();
  let msgText = "Consulta Em Triagem!";
  let msgType = "success";

  return useMutation({
    mutationFn: async (id) => {
      return await api.patch(`/consulta/statustriagem/${id}`);
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["consultas"] });
    },
    onError: (error) => {
      msgText = error?.response?.data?.message;
      msgType = "error";
      setFlashMessage(msgText, msgType);
    },
  });
}

export function useListarFinalizadas() {
  return useQuery({
    queryKey: ["consultas", "finalizadas"],
    queryFn: async () => {
      const res = await api.get("/consulta/finalizadas");
      return res.data;
    },
  });
}
