import {
  useListarConsultas,
  useDeletarConsulta,
} from "../../../hooks/useConsultas";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { useConsultasRealtime } from "../../../hooks/useConsultasRealtime";
import { useMudarStatus } from "../../../hooks/useConsultas";
import { useContext } from "react";
import { Context } from "../../../context/UserContext";
import TabelaConsulta from "./TabelaConsulta";

function ListarConsultaHoje() {
  useConsultasRealtime("consultas", "hoje");
  const { data: consultas, isLoading } = useListarConsultas();
  const { mutate: mudarStatus } = useMudarStatus();
  const { mutate: deletarConsulta } = useDeletarConsulta();
  const { user } = useContext(Context);

  if (isLoading) return <p>Carregando...</p>;

  return (
    <section className="container">
      <div className="header">
        <h1>Consultas Hoje</h1>
        {user.role === "recepcao" && (
          <Link
            className="cadastrar"
            to={`cadastrar`}
          >
            {" "}
            <FaPlus /> Nova Consulta
          </Link>
        )}
      </div>
      <TabelaConsulta
        data={consultas}
        deletar={deletarConsulta}
        mudarStatus={mudarStatus}
        user={user}
      />
    </section>
  );
}

export default ListarConsultaHoje;
