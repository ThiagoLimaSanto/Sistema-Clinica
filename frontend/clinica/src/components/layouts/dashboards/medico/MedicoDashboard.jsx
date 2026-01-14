import "../admistrador/Admin.css";
import "./Medico.css";
import {
  useListarAgendadas,
  useListarConsultas,
  useDeletarConsulta,
} from "../../../../hooks/useConsultas";
import { useConsultasRealtime } from "../../../../hooks/useConsultasRealtime";
import TabelaConsulta from "../TabelaConsulta";

function MedicoDashboard() {
  useConsultasRealtime("consultas");
  const { data: consultas, isLoading } = useListarConsultas();
  const { mutate: deletarConsulta } = useDeletarConsulta();
  const { data: consultasAgendadas = [], isLoading: isLoadingAgendadas } =
    useListarAgendadas();

  if (isLoading || isLoadingAgendadas) return <p>Carregando...</p>;

  return (
    <section className="container-dashboard">
      <div>
        <h1>Início</h1>
      </div>
      <div className="item">
        <h2>
          Consultas Para Hoje:{" "}
          <span className="agendas">{consultas.total}</span>
        </h2>
        <TabelaConsulta
          data={consultas}
          deletar={deletarConsulta}
          user={{ role: "medico" }}
        />
      </div>
      <div className="item">
        <h2>
          Consultas Agendadas:{" "}
          <span className="agendas">{consultasAgendadas.total}</span>
        </h2>
        <TabelaConsulta
          data={consultasAgendadas}
          user={{ role: "medico" }}
        />
      </div>
    </section>
  );
}

export default MedicoDashboard;
