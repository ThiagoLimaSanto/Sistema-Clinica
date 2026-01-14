import { useState } from "react";
import "./Consulta.css";
import { useNavigate } from "react-router-dom";
import { useGerarConsulta } from "../../hooks/useConsultas";
import { useListarPacientes } from "../../hooks/usePacientes";
import { useMedicos } from "../../hooks/useMedicos";
import Input from "./Input";

function GerarConsulta() {
  const [consulta, setConsulta] = useState({
    prioridade: "1",
    hora: "08:00",
  });
  const { mutate: gerarConsulta } = useGerarConsulta();
  const { data: pacientes = [], isLoading: isLoadingPaciente } =
    useListarPacientes();
  const { data: medicos = [], isLoading: isLoadingMedico } = useMedicos();
  const navigate = useNavigate();

  if (isLoadingPaciente || isLoadingMedico) return <p>Carregando...</p>;

  function handleClickLeaave(e) {
    e.preventDefault();
    navigate(-1);
  }

  function handleChange(e) {
    setConsulta({
      ...consulta,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    gerarConsulta({
      consulta,
    });
  }

  return (
    <section className="container">
      <div>
        <h1>Nova Consulta</h1>
      </div>
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="control consulta">
              <label htmlFor="paciente">Paciente:</label>
              <select
                name="paciente"
                id="paciente"
                value={consulta.paciente || ""}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Selecione um paciente
                </option>
                {pacientes.data &&
                  pacientes.data.map((paciente) => (
                    <option key={paciente._id} value={paciente._id}>
                      {paciente.nome}
                    </option>
                  ))}
              </select>
            </div>
            <div className="control consulta">
              <label htmlFor="medico">Médico:</label>
              <select
                name="medico"
                id="medico"
                value={consulta.medico || ""}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Selecione um médico
                </option>
                {medicos.data &&
                  medicos.data.map((medico) => (
                    <option key={medico._id} value={medico._id}>
                      {medico.usuario.nome}
                    </option>
                  ))}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="control">
              <label htmlFor="data">Data:</label>
              <Input
                className="triagem-control"
                type="date"
                name="data"
                handleOnChange={handleChange}
                value={consulta.data || ""}
              />
            </div>
            <div className="control">
              <label>Horário</label>
              <select
                name="hora"
                id="hora"
                value={consulta.hora || "08:00"}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Selecione...
                </option>
                <option value="08:00">08:00</option>
                <option value="08:30">08:30</option>
                <option value="09:00">09:00</option>
                <option value="09:30">09:30</option>
                <option value="10:00">10:00</option>
                <option value="10:30">10:30</option>
                <option value="11:00">11:00</option>
                <option value="11:30">11:30</option>
                <option value="13:00">13:00</option>
                <option value="13:30">13:30</option>
                <option value="14:00">14:00</option>
                <option value="14:30">14:30</option>
                <option value="15:00">15:00</option>
                <option value="15:30">15:30</option>
                <option value="16:00">16:00</option>
                <option value="16:30">16:30</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="control consulta">
              <label htmlFor="prioridade">Prioridade:</label>
              <select
                name="prioridade"
                id="prioridade"
                value={consulta.prioridade || "1"}
                onChange={handleChange}
              >
                <option value="" disabled>
                  Selecione a prioridade
                </option>
                <option value="1">Baixa</option>
                <option value="2">Média</option>
                <option value="3">Alta</option>
              </select>
            </div>
            <div className="control">
              <label>Convénio / Plano</label>
              <select
                value={consulta.convenio || "Particular"}
                onChange={handleChange}
                name="convenio"
                id="convenio"
              >
                <option value="Particular">Particular (Sem Plano)</option>
                <option value="Unimed">Unimed</option>
                <option value="Bradesco Saude">Bradesco Saúde</option>
                <option value="Amil">Amil</option>
                <option value="SulAmerica">SulAmérica</option>
              </select>
            </div>
          </div>
          <div className="button">
            <button onClick={handleClickLeaave}>Cancelar</button>
            <input type="submit" value="Agendar" />
          </div>
        </form>
      </div>
    </section>
  );
}
export default GerarConsulta;
