import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

function normalizeUsuario(data, role) {
  if (!data) return {};

  if (role === "paciente") {
    return {
      nome: data.nome,
      telefone: data.telefone,
      rg: data.rg,
      cpf: data.cpf,
      data_nascimento: data.data_nascimento,
      endereco: data.endereco,
      senha: "",
    };
  }

  return {
    nome: data.usuario?.nome,
    email: data.usuario?.email,
    telefone: data.usuario?.telefone,
    senha: "",
    especialidade: data.especialidade,
    matricula: data.matricula,
    turno: data.turno,
  };
}

export function useGetUsuarioPorId({ role, id, isMe = false }) {
  return useQuery({
    queryKey: ["usuario", isMe ? "me" : role, isMe ? "me" : id],

    queryFn: async () => {
      let res;

      if (isMe) {
        res = await api.get("/usuario/me");
        return normalizeUsuario(res.data.data, role);
      }

      if (!id) {
        throw new Error("ID é obrigatório quando não é /me");
      }

      switch (role) {
        case "paciente":
          res = await api.get(`/paciente/${id}`);
          break;

        case "medico":
          res = await api.get(`/medico/listarporid/${id}`);
          break;

        case "atendente":
          res = await api.get(`/atendente/listarporid/${id}`);
          break;

        default:
          throw new Error(`Role inválida: ${role}`);
      }

      return normalizeUsuario(res.data.data, role);
    },

    enabled: isMe || !!id,
  });
}
