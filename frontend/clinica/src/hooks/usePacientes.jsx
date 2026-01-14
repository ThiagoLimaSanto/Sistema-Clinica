import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../utils/api";
import useFlashMessage from "./useFlashMessage";
import { useNavigate } from "react-router-dom";

export function useListarPacientes(valor) {
    return useQuery({
        queryKey: ["pacientes", valor],
        queryFn: async () => {
            const res = await api.get("/paciente/listarpacientes", {
                params: { nome: valor },
            })
            return res.data;
        }
    });
}

export function useListarPacientesPorId(id) {
    return useQuery({
        queryKey: ["pacientes", id],
        queryFn: async () => {
            const res = await api.get(`/paciente/${id}`)
            return res.data;
        }
    });
}

export function useEditarPaciente() {
    const client = useQueryClient();
    const { setFlashMessage } = useFlashMessage()
    const navigate = useNavigate()
    let msgText = "Paciente editado com sucesso!"
    let msgType = "success"

    return useMutation({
        mutationFn: async ({id, ...dados}) => {
            return await api.patch(`/paciente/editar/${id}`, dados);
        },

        onSuccess: () => {
            setFlashMessage(msgText, msgType)
            client.invalidateQueries({ queryKey: ["pacientes"] });
            navigate(-1)
        },
        onError: (error) => {
            msgText = error?.response?.data?.message;
            msgType = "error";
            setFlashMessage(msgText, msgType);
        }
    });
}


export function useDeletarPaciente() {
    const client = useQueryClient();
    const { setFlashMessage } = useFlashMessage()
    let msgText = "Paciente deletado com sucesso!"
    let msgType = "success"

    return useMutation({
        mutationFn: async (id) => {
            return await api.patch(`/paciente/inativar/${id}`);
        },

        onSuccess: () => {
            setFlashMessage(msgText, msgType)
            client.invalidateQueries({ queryKey: ["pacientes"] });
        },
        onError: (error) => {
            msgText = error?.response?.data?.message;
            msgType = "error";
            setFlashMessage(msgText, msgType);
        }
    });
}

export function useCadastrarPaciente() {
    const client = useQueryClient();
    const { setFlashMessage } = useFlashMessage()
    const navigate = useNavigate()
    let msgText = "Paciente cadastrado com sucesso!"
    let msgType = "success"

    return useMutation({
        mutationFn: async (paciente) => {
            return await api.post(`/paciente/cadastrar`, paciente);
        },

        onSuccess: () => {
            setFlashMessage(msgText, msgType)
            client.invalidateQueries({ queryKey: ["pacientes"] });
            navigate(-1)
        },
        onError: (error) => {
            msgText = error?.response?.data?.message;
            msgType = "error";
            setFlashMessage(msgText, msgType);
        }
    });
}