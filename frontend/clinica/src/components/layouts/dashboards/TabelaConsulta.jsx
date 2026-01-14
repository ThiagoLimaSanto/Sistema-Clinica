import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Context } from "../../../context/UserContext";
import { useContext } from "react";
import "./Usuarios.css";
function TabelaConsulta({ data, deletar, mudarStatus }) {
  const { user } = useContext(Context);
  
  return (
    <div className="tabela">
      <table className="tabela-usuarios">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Medico</th>
            <th>prioridade</th>
            <th>Data</th>
            <th>Hora</th>
            <th>status</th>
            <th className="acoes-remover">Ações</th>
          </tr>
        </thead>

        <tbody>
          {data.data.map((c, index) => (
            <tr
              key={c._id}
              className={index % 2 === 0 ? "linha-par" : "linha-impar"}
            >
              <td>{c.paciente.nome}</td>
              <td>{c.medico.usuario.nome}</td>
              <td>
                {c.prioridade === "1" && "Baixa"}{" "}
                {c.prioridade === "2" && "Média"}{" "}
                {c.prioridade === "3" && "Alta"}
              </td>
              <td>{new Date(c.data).toLocaleDateString("pt-BR")}</td>
              <td>{c.hora}</td>
              <td>{c.status}</td>
              <td className="acoes">
                {c.status !== "cancelada" && (
                  <button className="remover" onClick={() => deletar(c._id)}>
                    Cancelar
                  </button>
                )}
                {(user.role === "medico" && c.status !== "agendada") && (
                  <Link
                    className="iniciar"
                    to={`/consultas/atendimento/${c._id}`}
                    onClick={() => mudarStatus(c._id)}
                  >
                    {" "}
                    <FaPlus /> Iniciar Atendimento
                  </Link>
                )}
                {(user.role === "triagem" && c.status === "Em Espera para Triagem") && (
                  <Link
                    className="iniciar"
                    to={`triagem/${c._id}`}
                    state={{ responsavel: user._id }}
                    onClick={() => mudarStatus(c._id)}
                  >
                    {" "}
                    <FaPlus /> Iniciar Triagem
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TabelaConsulta;
