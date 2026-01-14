import { useNavigate, useParams } from "react-router-dom";
import Input from "./Input";
import { useState } from "react";
import { useTriagem } from "../../hooks/useConsultas";
import { useLocation } from "react-router-dom";
import "./Triagem.css";

function Triagem() {
  const { id } = useParams();
  const { responsavel } = useLocation().state;
  const { mutate: salvarTriagem } = useTriagem();
  const [consulta, setConsulta] = useState({
    triagem: { responsavel: responsavel, alergias_informadas: [] },
  });
  const [alergiaInput, setAlergiaInput] = useState("");
  const navigate = useNavigate();

  function handleClickLeave(e) {
    e.preventDefault();
    navigate(-1);
  }

  function handleChange(name, value) {
    setConsulta((prevConsulta) => ({
      ...prevConsulta,
      triagem: {
        ...prevConsulta.triagem,
        [name]: value,
      },
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    salvarTriagem({
      id,
      triagem: consulta.triagem,
    });
  }

  const addAlergia = (e) => {
    e && e.preventDefault();
    if (!alergiaInput.trim()) return;
    const novaLista = [...consulta.triagem.alergias_informadas, alergiaInput];
    setConsulta({
      ...consulta,
      triagem: { ...consulta.triagem, alergias_informadas: novaLista },
    });
    setAlergiaInput("");
  };

  const removeAlergia = (indexToRemove) => {
    const novaLista = consulta.triagem.alergias_informadas.filter(
      (_, i) => i !== indexToRemove
    );
    setConsulta({
      ...consulta,
      triagem: { ...consulta.triagem, alergias_informadas: novaLista },
    });
  };

  const handleAlergiaChange = (e) => {
    const value = e.target.value;
    setAlergiaInput(value);
  };

  return (
    <section>
      <header className="header">
        <h1>Triagem Médica</h1>
      </header>
      <div className="triagem-container">
        <div className="sinais-vitais">
          <h2>Sinais Vitais</h2>
        </div>
        <div className="triagem-form">
          <form>
            <div className="triagem-control">
              <label htmlFor="temperatura">Temperatura (°C):</label>
              <Input
                type="text"
                name="temperatura"
                placeHolder="Digite a temperatura"
                handleOnChange={(e) =>
                  handleChange(e.target.name, e.target.value)
                }
                value={consulta.triagem.temperatura || ""}
              />
            </div>
            <div className="triagem-control">
              <label htmlFor="pressao_arterial">Pressão Arterial:</label>
              <Input
                type="text"
                name="pressao_arterial"
                placeHolder="Digite a pressão arterial"
                handleOnChange={(e) =>
                  handleChange(e.target.name, e.target.value)
                }
                value={consulta.triagem.pressao_arterial || ""}
              />
            </div>
            <div className="triagem-control">
              <label htmlFor="saturacao_o2">Saturação (o2):</label>
              <Input
                type="text"
                name="saturacao_o2"
                placeHolder="Digite a saturação de oxigênio"
                handleOnChange={(e) =>
                  handleChange(e.target.name, e.target.value)
                }
                value={consulta.triagem.saturacao_o2 || ""}
              />
            </div>
            <div className="triagem-control">
              <label htmlFor="glicemia">Glicemia:</label>
              <Input
                type="text"
                name="glicemia"
                placeHolder="Digite a glicemia"
                handleOnChange={(e) =>
                  handleChange(e.target.name, e.target.value)
                }
                value={consulta.triagem.glicemia || ""}
              />
            </div>
            <div className="triagem-control">
              <label htmlFor="altura">Altura:</label>
              <Input
                type="text"
                name="altura"
                placeHolder="Digite a altura"
                handleOnChange={(e) =>
                  handleChange(e.target.name, e.target.value)
                }
                value={consulta.triagem.altura || ""}
              />
            </div>
            <div className="triagem-control">
              <label htmlFor="peso">Peso:</label>
              <Input
                type="text"
                name="peso"
                placeHolder="Digite o peso"
                handleOnChange={(e) =>
                  handleChange(e.target.name, e.target.value)
                }
                value={consulta.triagem.peso || ""}
              />
            </div>
            <div className="triagem-control-full">
              <div className="triagem-control">
                <p>Adicionar Alergia:</p>
                <div className="triagem-control">
                  <input
                    name="alergias_informadas"
                    value={alergiaInput}
                    onChange={handleAlergiaChange}
                    placeholder="Nome da Alergia"
                    onKeyDown={(e) => e.key === "Enter" && addAlergia(e)}
                  />
                  <button
                    className="btn-alergias"
                    type="button"
                    onClick={addAlergia}
                  >
                    +
                  </button>
                </div>
                <div className="lista-alergias">
                  {consulta.triagem.alergias_informadas.length > 0 ? (
                    consulta.triagem.alergias_informadas.map((c, i) => (
                      <div key={i} className="item-alergia">
                        <div className="info-alergia">
                          <strong>{c}</strong>
                        </div>
                        <div>
                          <button
                            type="button"
                            className="btn-remover"
                            onClick={() => removeAlergia(i)}
                          >
                            x
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted">Nenhuma alergia prescrita.</p>
                  )}
                </div>
              </div>

              <div className="classificacao-container">
                <h2>Classificação de Risco:</h2>
                <select
                  name="classificacao_risco"
                  id="classificacao_risco"
                  value={consulta.triagem.classificacao_risco || ""}
                  onChange={(e) => handleChange(e.target.name, e.target.value)}
                >
                  <option value="">Selecione...</option>
                  <option value="1">Não Urgente</option>
                  <option value="2">Pouco Urgente</option>
                  <option value="3">Emergência</option>
                </select>
              </div>
            </div>
          </form>
          <div className="btn-triagem">
            <button className="cancelar" onClick={handleClickLeave}>
              Cancelar
            </button>
            <button className="iniciar" onClick={handleSubmit}>
              Salvar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Triagem;
