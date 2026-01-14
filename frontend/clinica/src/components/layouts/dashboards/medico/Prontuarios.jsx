import { useParams } from "react-router-dom";
import "./Prontuario.css";
import { FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useListarProntuario } from "../../../../hooks/useProntuario";
import DadosPaciente from "./DadosPaciente";
import { useListarConsultasPorPaciente } from "../../../../hooks/useConsultas";
import { useListarPacientesPorId } from "../../../../hooks/usePacientes";

function Prontuario() {
  const [abaAtiva, setAbaAtiva] = useState("historico");

  const [itemSelecionado, setItemSelecionado] = useState(null);

  const { id } = useParams();
  const { data: prontuarios, isLoading } = useListarProntuario(id);
  const { data: paciente, isLoading: isLoadingPaciente } =
    useListarPacientesPorId(id);
  const { data: consulta, isLoading: isLoadingConsulta } =
    useListarConsultasPorPaciente(id);

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) setItemSelecionado(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  if (isLoading || isLoadingPaciente || isLoadingConsulta)
    return <p>Carregando...</p>;

  return (
    <section className="container">
      {itemSelecionado && (
        <div className="modal-overlay" onClick={() => setItemSelecionado(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <button
                className="btn-close"
                onClick={() => setItemSelecionado(null)}
              >
                <FaTimes />
              </button>
              <h2>Detalhes</h2>
            </div>

            <div className="modal-body">
              {abaAtiva === "historico" && (
                <>
                  <div className="modal-section">
                    <h3>Anamnese:</h3>
                    <p>
                      <strong>Queixa Principal:</strong>{" "}
                      {itemSelecionado.anamnese.queixa_principal}
                    </p>
                    <p>
                      <strong>HMA:</strong>{" "}
                      {itemSelecionado.anamnese.historia_molestia_atual}
                    </p>
                    <p>
                      <strong>Histórico Familiar:</strong>{" "}
                      {itemSelecionado.anamnese.historico_familiar}
                    </p>
                    <p>
                      <strong>Hábitos:</strong>{" "}
                      {itemSelecionado.anamnese.habitos_vida}
                    </p>
                    <p>
                      <strong>Medicamentos em Uso:</strong>{" "}
                      {itemSelecionado.anamnese.medicamentos_em_uso}
                    </p>
                  </div>

                  <div className="modal-section">
                    <h3>Exame Físico:</h3>
                    <p>
                      <strong>Geral:</strong>{" "}
                      {itemSelecionado.exame_fisico.observacao_geral}
                    </p>
                    <p>
                      <strong>Respiratório:</strong>{" "}
                      {itemSelecionado.exame_fisico.aparelho_respiratorio}
                    </p>
                    <p>
                      <strong>Cardiovascular:</strong>{" "}
                      {itemSelecionado.exame_fisico.aparelho_cardiovascular}
                    </p>
                    <p>
                      <strong>Abdômen:</strong>{" "}
                      {itemSelecionado.exame_fisico.abdomen}
                    </p>
                    <p>
                      <strong>Neurológico:</strong>{" "}
                      {itemSelecionado.exame_fisico.neurologico}
                    </p>
                    <p>
                      <strong>Outros:</strong>{" "}
                      {itemSelecionado.exame_fisico.outros_achados}
                    </p>
                  </div>

                  <div className="modal-section">
                    <h3>Diagnóstico e Conduta:</h3>
                    <p>
                      <strong>Hipóteses:</strong>{" "}
                      {itemSelecionado.diagnostico.hipoteses?.join(", ")}
                    </p>
                    <p>
                      <strong>CID:</strong>{" "}
                      {itemSelecionado.diagnostico.cid_principal}
                    </p>
                    <p>
                      <strong>Orientações:</strong>{" "}
                      {itemSelecionado.conduta.orientacoes_gerais}
                    </p>
                    <p>
                      <strong>Retorno:</strong>{" "}
                      {itemSelecionado.conduta.retorno}
                    </p>
                  </div>
                </>
              )}
              {abaAtiva === "consultas" && (
                <div className="modal-section">
                  <h3>Dados da Triagem:</h3>
                  <p>
                    <strong>Pressão Arterial</strong>:{" "}
                    {itemSelecionado.consulta.triagem?.pressao_arterial || "-"}
                  </p>
                  <p>
                    <strong>temperatura</strong>:{" "}
                    {itemSelecionado.consulta.triagem?.temperatura || "-"} °C
                  </p>
                  <p>
                    <strong>Altura</strong>:{" "}
                    {itemSelecionado.consulta.triagem?.altura || "-"}
                  </p>
                  <p>
                    <strong>Peso</strong>:{" "}
                    {itemSelecionado.consulta.triagem?.peso || "-"} kg
                  </p>
                  <p>
                    <strong>Saturação de O2</strong>:{" "}
                    {itemSelecionado.consulta.triagem?.saturacao_o2 || "-"}%
                  </p>
                  <p>
                    <strong>Glicemia</strong>:{" "}
                    {itemSelecionado.consulta.triagem?.glicemia || "-"} mg/dL
                  </p>
                  <p>
                    <strong>Alergia</strong>:{" "}
                    {itemSelecionado.consulta.triagem?.alergias_informadas ||
                      "-"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <DadosPaciente data={paciente} convenio={consulta?.data?.convenio} />

      <div className="header">
        <h1>Prontuário Médico</h1>
      </div>

      <div className="prontuario">
        {prontuarios?.data?.length === 0 ? (
          <p>Nenhum prontuário encontrado para este paciente.</p>
        ) : (
          <div className="btns">
            <button
              className={`btn ${abaAtiva === "historico" ? "active" : ""}`}
              onClick={() => setAbaAtiva("historico")}
            >
              Histórico
            </button>
            <button
              className={`btn ${abaAtiva === "consultas" ? "active" : ""}`}
              onClick={() => setAbaAtiva("consultas")}
            >
              Consultas
            </button>
            <button
              className={`btn ${abaAtiva === "exames" ? "active" : ""}`}
              onClick={() => setAbaAtiva("exames")}
            >
              Exames
            </button>
            <button
              className={`btn ${abaAtiva === "prescricao" ? "active" : ""}`}
              onClick={() => setAbaAtiva("prescricao")}
            >
              Prescrição
            </button>
          </div>
        )}

        {prontuarios?.data?.map((p) => (
          <div key={p._id} className="cads-itens">
            <div className="data">
              <p>{new Date(p.createdAt).toLocaleDateString("pt-BR")} -</p>
              <p>{p.medico?.usuario?.nome}</p>
            </div>

            {abaAtiva === "historico" && (
              <>
                <p>
                  <span>Queixa</span>: {p.anamnese?.queixa_principal}
                </p>
                <p>
                  <span>Diagnóstico</span>:{" "}
                  {p.diagnostico?.hipoteses?.[0] || "Não informado."}
                </p>
                <button
                  className="detalhes"
                  onClick={() => setItemSelecionado(p)}
                >
                  Ver Detalhes
                </button>
              </>
            )}

            {abaAtiva === "consultas" && (
              <>
                <p>
                  <span>Prioridade</span>: {p.consulta?.prioridade}
                </p>
                <p>
                  <span>Status</span>: {p.consulta?.status}
                </p>
                <button
                  className="detalhes"
                  onClick={() => setItemSelecionado(p)}
                >
                  Ver Detalhes
                </button>
              </>
            )}
            {abaAtiva === "exames" &&
              p.conduta?.exames_solicitados?.map((exame, idx) => (
                <div
                  key={idx}
                  style={{
                    marginBottom: "10px",
                    borderBottom: "1px dashed #6e6e6eff",
                    paddingBottom: "5px",
                  }}
                >
                  <p>
                    <strong>Nome de Exame</strong>: {exame.nome}
                  </p>
                  <p>
                    <strong>Observações</strong>: {exame.obs}
                  </p>
                </div>
              ))}

            {abaAtiva === "prescricao" &&
              p.conduta?.prescricao_medicamentos?.map((med, idx) => (
                <div
                  key={idx}
                  style={{
                    marginBottom: "10px",
                    borderBottom: "1px dashed #6e6e6eff",
                    paddingBottom: "5px",
                  }}
                >
                  <p>
                    <strong>Medicamento</strong>: {med.nome}
                  </p>
                  <p>
                    <strong>Dosagem</strong>: {med.dosagem}
                  </p>
                  <p>
                    <strong>frequência</strong>: {med.frequencia}
                  </p>
                  <p>
                    <strong>Duração</strong>: {med.duracao}
                  </p>
                </div>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}
export default Prontuario;