import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../utils/api";
import useFlashMessage from "./useFlashMessage";
import { useNavigate } from "react-router-dom";

export function useMedicos(valor) {
  return useQuery({
    queryKey: ["medicos", valor],
    queryFn: async () => {
      const res = await api.get("/medico/listar", {
        params: { nome: valor },
      });
      return res.data;
    },
  });
}

export function useCadastrarMedico() {
  const client = useQueryClient();
  const { setFlashMessage } = useFlashMessage();
  const navigate = useNavigate();
  let msgText = "Medico cadastrado com sucesso!";
  let msgType = "success";

  return useMutation({
    mutationFn: async (medico) => {
      return await api.post(`/medico/cadastrar`, medico);
    },

    onSuccess: () => {
      setFlashMessage(msgText, msgType);
      client.invalidateQueries({ queryKey: ["medicos"] });
      navigate(-1);
    },
    onError: (error) => {
      msgText = error?.response?.data?.message;
      msgType = "error";
      setFlashMessage(msgText, msgType);
    },
  });
}

export function useEditarMedico() {
  const client = useQueryClient();
  const { setFlashMessage } = useFlashMessage();
  const navigate = useNavigate();
  let msgText = "Médico editado com sucesso!";
  let msgType = "success";

  return useMutation({
    mutationFn: async ({ id, ...dados }) => {
      const url = id ? `/medico/editar/${id}` : `/medico/editar/`;
      return await api.patch(url, dados);
    },

    onSuccess: () => {
      setFlashMessage(msgText, msgType);
      client.invalidateQueries({ queryKey: ["medicos"] });
      navigate(-1);
    },
    onError: (error) => {
      msgText = error?.response?.data?.message;
      msgType = "error";
      setFlashMessage(msgText, msgType);
    },
  });
}

export function useDeletarMedico() {
  const client = useQueryClient();
  const { setFlashMessage } = useFlashMessage();
  let msgText = "Medico deletado com sucesso!";
  let msgType = "success";

  return useMutation({
    mutationFn: async (id) => {
      return await api.delete(`/medico/deletar/${id}`);
    },

    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["medicos"] });
      setFlashMessage(msgText, msgType);
    },
    onError: (error) => {
      msgText = error?.response?.data?.message;
      msgType = "error";
      setFlashMessage(msgText, msgType);
    },
  });
}
