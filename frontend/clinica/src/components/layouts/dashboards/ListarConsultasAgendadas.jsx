import {
  useListarAgendadas,
  useDeletarConsulta,
} from "../../../hooks/useConsultas";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { useConsultasRealtime } from "../../../hooks/useConsultasRealtime";
import { useContext } from "react";
import { Context } from "../../../context/UserContext";
import TabelaConsulta from "./TabelaConsulta";

function ListarConsultaAgendadas() {
  useConsultasRealtime("consultas", "agendadas");
  const { data: consultas, isLoading } = useListarAgendadas();
  const { mutate: deletarConsulta } = useDeletarConsulta();
  const { user } = useContext(Context);

  if (isLoading) return <p>Carregando...</p>;

  return (
    <section className="container">
      <div className="header">
        <h1>Consultas Agendadas</h1>
        {user.role === "recepcao" && (
          <Link
            className="cadastrar"
            to={`/consultas/agendar`}
          >
            {" "}
            <FaPlus /> Agendar Nova Consulta
          </Link>
        )}
      </div>
      <TabelaConsulta
        data={consultas}
        deletar={deletarConsulta}
        user={user}
      />
    </section>
  );
}

export default ListarConsultaAgendadas;
