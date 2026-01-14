import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import "./Usuarios.css";
import { useContext } from "react";
import { Context } from "../../../context/UserContext";

function TabelaUser({ data, deletar, role }) {
  const { user } = useContext(Context);

  return (
    <div className="tabela">
      <table className="tabela-usuarios">
        <thead>
          <tr>
            <th>Nome</th>
            {role !== "paciente" ? (
              <>
                <th>E-mail</th>
                {role === "atendente" && <th>Turno</th>}
                {role === "medico" && <th>Especialidade</th>}
              </>
            ) : (
              <>
                <th>Data de Nascimento</th>
                <th>Endereço</th>
              </>
            )}
            <th>Telefone</th>
            <th>Ativo</th>
            {(user.role === "recepcao" ||
              user.role === "admin" ||
              user.role === "medico") && (
              <th className="acoes-remover">Ações</th>
            )}
          </tr>
        </thead>

        <tbody>
          {data.data?.map((a, index) => (
            <tr
              key={a._id}
              className={index % 2 === 0 ? "linha-par" : "linha-impar"}
            >
              {role !== "paciente" ? (
                <>
                  <td>{a.usuario.nome}</td>
                  <td>{a.usuario.email}</td>
                  {(role === "atendente" && <td>{a.turno}</td>) ||
                    (role === "medico" && <td>{a.especialidade}</td>)}
                  <td>{a.usuario.telefone || "----------"}</td>
                  <td>{a.usuario.ativo ? "Sim" : "Não"}</td>
                </>
              ) : (
                <>
                  <td>{a.nome}</td>
                  <td>
                    {new Date(a.data_nascimento).toLocaleDateString("pt-BR", {
                      timeZone: "UTC",
                    })}
                  </td>
                  <td>{a.endereco}</td>
                  <td>{a.telefone || "----------"}</td>
                  <td>{a.ativo ? "Sim" : "Não"}</td>
                </>
              )}
              <td className="acoes">
                {(user.role === "recepcao" || user.role === "admin") && (
                  <>
                    <Link
                      className="editar"
                      to={`editar/${a._id}`}
                      state={{ role: role }}
                    >
                      <FaPlus />
                      Editar
                    </Link>
                    <button
                      className="remover"
                      onClick={() => {
                        deletar(a._id);
                      }}
                    >
                      Remover
                    </button>
                  </>
                )}
                {user.role === "medico" && (
                  <Link
                    className="iniciar"
                    to={`/medicos/prontuarios/${a._id}`}
                    state={{ usuarioDados: a, role: role }}
                  >
                    <FaPlus />
                    Prontuário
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

export default TabelaUser;
