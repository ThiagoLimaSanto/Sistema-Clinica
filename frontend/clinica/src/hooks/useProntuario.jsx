import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";
import useFlashMessage from "./useFlashMessage";

export function useListarProntuario(id) {
    return useQuery({
        queryKey: ["prontuario"],
        queryFn: async () => {
            const res = await api.get(`prontuario/listar/${id}`);
            return res.data;
        }
    });
}

export function useGerarProntuario() {
    const client = useQueryClient();
    const { setFlashMessage } = useFlashMessage()
    const navigate = useNavigate()
    let msgText = "Prontuario gerado com sucesso!"
    let msgType = "success"

    return useMutation({
        mutationFn: async (prontuario) => {
            return await api.post(`/prontuario/gerar`, prontuario);
        },

        onSuccess: () => {
            setFlashMessage(msgText, msgType)
            client.invalidateQueries({ queryKey: ["prontuario"] });
            navigate(-1)
        },
        onError: (error) => {
            msgText = error?.response?.data?.message;
            msgType = "error";
            setFlashMessage(msgText, msgType);
        }
    });
}