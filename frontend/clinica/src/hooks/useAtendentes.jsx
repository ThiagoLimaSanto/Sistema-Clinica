import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../utils/api";
import useFlashMessage from "./useFlashMessage";
import { useNavigate } from "react-router-dom";

export function useAtendentes(valor) {
    return useQuery({
        queryKey: ["atendentes", valor],
        queryFn: async () => {
            const res = await api.get("/atendente/listar", {
                params: { nome: valor },
            });
            return res.data;
        }
    });
}

export function useCadastrarAtendente() {
    const client = useQueryClient();
    const { setFlashMessage } = useFlashMessage()
    const navigate = useNavigate()
    let msgText = "Atendente cadastrado com sucesso!"
    let msgType = "success"

    return useMutation({
        mutationFn: async (atendente) => {
            return await api.post(`/atendente/cadastrar`, atendente);
        },

        onSuccess: () => {
            setFlashMessage(msgText, msgType)
            client.invalidateQueries({ queryKey: ["atendentes"] });
            navigate(-1)
        },
        onError: (error) => {
            msgText = error?.response?.data?.message;
            msgType = "error";
            setFlashMessage(msgText, msgType);
        }
    });
}

export function useEditarAtendente() {
    const client = useQueryClient();
    const { setFlashMessage } = useFlashMessage()
    const navigate = useNavigate()
    let msgText = "Atendente editado com sucesso!"
    let msgType = "success"

    return useMutation({
        mutationFn: async ({id, ...dados}) => {
            const url = id ? `/atendente/editar/${id}` : `/atendente/editar/`;
            
            return await api.patch(url, dados);
        },

        onSuccess: () => {
            setFlashMessage(msgText, msgType)
            client.invalidateQueries({ queryKey: ["atendentes"] });
            navigate(-1)
        },
        onError: (error) => {
            msgText = error?.response?.data?.message;
            msgType = "error";
            setFlashMessage(msgText, msgType);
        }
    });
}

export function useDeletarAtendente() {
    const { setFlashMessage } = useFlashMessage()
    const client = useQueryClient();
    let msgText = "Atendente deletado com sucesso!"
    let msgType = "success"

    return useMutation({
        mutationFn: async (id) => {
            return await api.delete(`/atendente/deletar/${id}`);
        },

        onSuccess: () => {
            setFlashMessage(msgText, msgType);
            client.invalidateQueries({ queryKey: ["atendentes"] });
        },
        onError: (error) => {
            msgText = error?.response?.data?.message;
            msgType = "error";
            setFlashMessage(msgText, msgType);
        }
    });
}