import React, { useReducer, useState } from "react";
import { useListarConsultasPorID } from "../../hooks/useConsultas";
import { useParams, useNavigate } from "react-router-dom";
import './Atendimento.css'
import DadosPaciente from "../layouts/dashboards/medico/DadosPaciente";
import { useGerarProntuario } from "../../hooks/useProntuario"

function setAtPath(obj, path, value) {
    const keys = path.split('.');
    const copy = { ...obj };
    let cur = copy;
    for (let i = 0; i < keys.length - 1; i++) {
        const k = keys[i];
        cur[k] = cur[k] ? { ...cur[k] } : {};
        cur = cur[k];
    }
    cur[keys[keys.length - 1]] = value;
    return copy;
}

function reducer(state, action) {
    switch (action.type) {
        case 'SET_PATH':
            return setAtPath(state, action.path, action.value);
        case 'RESET':
            return action.payload;
        default:
            return state;
    }
}

const Atendimento = () => {
    const { id } = useParams();
    const { mutate: gerarProntuario } = useGerarProntuario();
    const navigate = useNavigate();

    const initialProntuario = {
        consulta: id,
        conduta: {
            atestado: { cid_no_atestado: false, dias_afastamento: '' },
            prescricao_medicamentos: [],
            exames_solicitados: [],
            orientacoes_gerais: '',
            retorno: ''
        },
        diagnostico: {
            hipoteses: [],
            tipo: 'Suspeita',
            cid_principal: ''
        },
        anamnese: {
            queixa_principal: '',
            historia_molestia_atual: '',
            historico_familiar: '',
            habitos_vida: '',
            medicamentos_em_uso: ''
        },
        exame_fisico: {
            observacao_geral: '',
            aparelho_respiratorio: '',
            aparelho_cardiovascular: '',
            abdomen: '',
            neurologico: '',
            outros_achados: ''
        }
    };

    const [prontuario, dispatch] = useReducer(reducer, initialProntuario);
    const { data: consultas, isLoading } = useListarConsultasPorID(id);

    const [abaAtiva, setAbaAtiva] = useState('historico');

    const [medicamentoInput, setMedicamentoInput] = useState({ nome: '', dosagem: '', frequencia: '', duracao: '' });
    const [examesInput, setExamesInput] = useState({ nome: '', obs: '' });
    const [hipoteseInput, setHipoteseInput] = useState('');

    if (isLoading) return <p>Carregando...</p>;

    function handleClickLeaave(e) {
        e.preventDefault();
        navigate(-1)
    }

    function handleChange(path, value) {
        dispatch({ type: 'SET_PATH', path, value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        gerarProntuario(prontuario);
    }

    const addMedicamento = (e) => {
        e && e.preventDefault();
        if (!medicamentoInput.nome.trim()) return;
        const novaLista = [...prontuario.conduta.prescricao_medicamentos, medicamentoInput];
        handleChange('conduta.prescricao_medicamentos', novaLista);
        setMedicamentoInput({ nome: '', dosagem: '', frequencia: '', duracao: '' });
    };

    const removeMedicamento = (indexToRemove) => {
        const novaLista = prontuario.conduta.prescricao_medicamentos.filter((_, i) => i !== indexToRemove);
        handleChange('conduta.prescricao_medicamentos', novaLista);
    };

    const handleMedChange = (e) => {
        const { name, value } = e.target;
        setMedicamentoInput(prev => ({ ...prev, [name]: value }));
    };

    const addExames = (e) => {
        e && e.preventDefault();
        if (!examesInput.nome.trim()) return;
        const novaLista = [...prontuario.conduta.exames_solicitados, examesInput];
        handleChange('conduta.exames_solicitados', novaLista);
        setExamesInput({ nome: '', obs: '' });
    };

    const removeExames = (indexToRemove) => {
        const novaLista = prontuario.conduta.exames_solicitados.filter((_, i) => i !== indexToRemove);
        handleChange('conduta.exames_solicitados', novaLista);
    };

    const handleExameChange = (e) => {
        const { name, value } = e.target;
        setExamesInput(prev => ({ ...prev, [name]: value }));
    };

    const addHipotese = (e) => {
        e && e.preventDefault();
        if (!hipoteseInput.trim()) return;
        const novasHipoteses = [...prontuario.diagnostico.hipoteses, hipoteseInput.trim()];
        handleChange('diagnostico.hipoteses', novasHipoteses);
        setHipoteseInput('');
    };

    const removeHipotese = (indexToRemove) => {
        const novasHipoteses = prontuario.diagnostico.hipoteses.filter((_, i) => i !== indexToRemove);
        handleChange('diagnostico.hipoteses', novasHipoteses);
    };

    const handlePrimitiveChange = (e) => {
        const { name, value, type, checked } = e.target;
        const val = type === 'checkbox' ? checked : value;
        handleChange(name, val);
    };

    return (
        <section className='container'>
            <DadosPaciente data={consultas} />
            <div className="header"><h1>Atendimento Médico</h1></div>

            <div className="prontuario">
                <div className="btns">
                    <button className={`btn ${abaAtiva === 'historico' ? 'active' : ''}`} onClick={() => setAbaAtiva('historico')}>Anamnese</button>
                    <button className={`btn ${abaAtiva === 'exames_fisicos' ? 'active' : ''}`} onClick={() => setAbaAtiva('exames_fisicos')}>Exame Físico</button>
                    <button className={`btn ${abaAtiva === 'diagnostico' ? 'active' : ''}`} onClick={() => setAbaAtiva('diagnostico')}>Diagnóstico</button>
                    <button className={`btn ${abaAtiva === 'prescricao_medicamentos' ? 'active' : ''}`} onClick={() => setAbaAtiva('prescricao_medicamentos')}>Medicamento</button>
                    <button className={`btn ${abaAtiva === 'exames_solicitados' ? 'active' : ''}`} onClick={() => setAbaAtiva('exames_solicitados')}>Exame</button>
                    <button className={`btn ${abaAtiva === 'atestado' ? 'active' : ''}`} onClick={() => setAbaAtiva('atestado')}>Atestado</button>
                    <button className={`btn ${abaAtiva === 'orientacoes_gerais' ? 'active' : ''}`} onClick={() => setAbaAtiva('orientacoes_gerais')}>Orientações</button>
                </div>

                <div className="form-prontuario-container">
                    <form>
                        {abaAtiva === 'historico' && (
                            <>
                                <div className="control">
                                    <label>Queixa principal:</label>
                                    <textarea
                                        name="anamnese.queixa_principal"
                                        value={prontuario.anamnese.queixa_principal}
                                        onChange={handlePrimitiveChange}
                                        rows={3}
                                        cols={50}
                                        placeholder="Descreva a queixa principal do paciente..."
                                    />
                                </div>

                                <div className="control">
                                    <label>História atual:</label>
                                    <textarea
                                        name="anamnese.historia_molestia_atual"
                                        value={prontuario.anamnese.historia_molestia_atual}
                                        onChange={handlePrimitiveChange}
                                        rows={3}
                                        cols={50}
                                        placeholder="Descreva a história atual do paciente..."
                                    />
                                </div>

                                <div className="control">
                                    <label>Histórico familiar:</label>
                                    <textarea
                                        name="anamnese.historico_familiar"
                                        value={prontuario.anamnese.historico_familiar}
                                        onChange={handlePrimitiveChange}
                                        rows={3}
                                        cols={50}
                                        placeholder="Descreva o histórico familiar do paciente..."
                                    />
                                </div>

                                <div className="control">
                                    <label>Hábitos de vida:</label>
                                    <textarea
                                        name="anamnese.habitos_vida"
                                        value={prontuario.anamnese.habitos_vida}
                                        onChange={handlePrimitiveChange}
                                        rows={3}
                                        cols={50}
                                        placeholder="Descreva os hábitos do paciente..."
                                    />
                                </div>

                                <div className="control">
                                    <label>Medicamentos em uso:</label>
                                    <textarea
                                        name="anamnese.medicamentos_em_uso"
                                        value={prontuario.anamnese.medicamentos_em_uso}
                                        onChange={handlePrimitiveChange}
                                        rows={3}
                                        cols={50}
                                        placeholder="Descreva os medicamentos que o paciente usa..."
                                    />
                                </div>
                            </>
                        )}

                        {abaAtiva === 'exames_fisicos' && (
                            <>
                                <div className="control">
                                    <label>Observação geral:</label>
                                    <textarea
                                        name="exame_fisico.observacao_geral"
                                        value={prontuario.exame_fisico.observacao_geral}
                                        onChange={handlePrimitiveChange}
                                        rows={3}
                                        cols={50}
                                    />
                                </div>

                                <div className="control">
                                    <label>Aparelho respiratório:</label>
                                    <textarea
                                        name="exame_fisico.aparelho_respiratorio"
                                        value={prontuario.exame_fisico.aparelho_respiratorio}
                                        onChange={handlePrimitiveChange}
                                        rows={2}
                                        cols={50}
                                    />
                                </div>

                                <div className="control">
                                    <label>Aparelho cardiovascular:</label>
                                    <textarea
                                        name="exame_fisico.aparelho_cardiovascular"
                                        value={prontuario.exame_fisico.aparelho_cardiovascular}
                                        onChange={handlePrimitiveChange}
                                        rows={2}
                                        cols={50}
                                    />
                                </div>

                                <div className="control">
                                    <label>Abdomen:</label>
                                    <textarea
                                        name="exame_fisico.abdomen"
                                        value={prontuario.exame_fisico.abdomen}
                                        onChange={handlePrimitiveChange}
                                        rows={2}
                                        cols={50}
                                    />
                                </div>

                                <div className="control">
                                    <label>Neurológico:</label>
                                    <textarea
                                        name="exame_fisico.neurologico"
                                        value={prontuario.exame_fisico.neurologico}
                                        onChange={handlePrimitiveChange}
                                        rows={2}
                                        cols={50}
                                    />
                                </div>

                                <div className="control">
                                    <label>Outros achados:</label>
                                    <textarea
                                        name="exame_fisico.outros_achados"
                                        value={prontuario.exame_fisico.outros_achados}
                                        onChange={handlePrimitiveChange}
                                        rows={2}
                                        cols={50}
                                    />
                                </div>
                            </>
                        )}

                        {abaAtiva === 'diagnostico' && (
                            <>
                                <div className="diagnostico">
                                    <div className="hipotese">
                                        <p>Hipóteses Diagnósticas</p>
                                        <div className="control-diagnostico">
                                            <input
                                                name="diagnostico.hipoteses"
                                                value={hipoteseInput}
                                                onChange={(e) => setHipoteseInput(e.target.value)}
                                                placeholder="Digite uma hipótese e aperte +"
                                                onKeyDown={(e) => e.key === 'Enter' && addHipotese(e)}
                                            />
                                            <button type="button" onClick={addHipotese}>+</button>
                                        </div>

                                        <div className="tags-container">
                                            {prontuario.diagnostico.hipoteses.map((hip, i) => (
                                                <span key={i} className="tag">
                                                    {hip}
                                                    <button type="button" onClick={() => removeHipotese(i)} className="btn-remove-tag">&times;</button>
                                                </span>
                                            ))}

                                            {prontuario.diagnostico.hipoteses.length === 0 && <span className="text-muted">Nenhuma hipótese adicionada ainda.</span>}
                                        </div>
                                    </div>

                                    <div className="control-diagnostico">
                                        <label>Tipo:</label>
                                        <select
                                            name="diagnostico.tipo"
                                            value={prontuario.diagnostico.tipo}
                                            onChange={handlePrimitiveChange}
                                        >
                                            <option value="Suspeita">Suspeita</option>
                                            <option value="Confirmado">Confirmado</option>
                                        </select>
                                    </div>
                                </div>
                            </>
                        )}

                        {abaAtiva === 'prescricao_medicamentos' && (
                            <>
                                <div className="prescricao-container">
                                    <p>Adicionar Medicamento:</p>
                                    <div className="medicamento-inputs">
                                        <input name="nome" value={medicamentoInput.nome} onChange={handleMedChange} placeholder="Nome do Remédio" />
                                        <input name="dosagem" value={medicamentoInput.dosagem} onChange={handleMedChange} placeholder="Dosagem" />
                                        <input name="frequencia" value={medicamentoInput.frequencia} onChange={handleMedChange} placeholder="Frequência" />
                                        <input name="duracao" value={medicamentoInput.duracao} onChange={handleMedChange} placeholder="Duração" onKeyDown={(e) => e.key === 'Enter' && addMedicamento(e)} />
                                        <button type="button" onClick={addMedicamento}>+</button>
                                    </div>

                                    <div className="lista-medicamentos">
                                        {prontuario.conduta.prescricao_medicamentos.length > 0 ? (
                                            prontuario.conduta.prescricao_medicamentos.map((med, i) => (
                                                <div key={i} className="item-medicamento">
                                                    <div className="info-med">
                                                        <strong>{med.nome}</strong>
                                                        <span>Dosagem: {med.dosagem}</span>
                                                        <span>Frequência: {med.frequencia}</span>
                                                        <span>Duração: {med.duracao}</span>
                                                    </div>
                                                    <button type="button" onClick={() => removeMedicamento(i)}>Remover</button>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-muted">Nenhum medicamento prescrito.</p>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}

                        {abaAtiva === 'exames_solicitados' && (
                            <>
                                <div className="prescricao-container">
                                    <p>Exames:</p>
                                    <div className="medicamento-inputs">
                                        <input name="nome" value={examesInput.nome} onChange={handleExameChange} placeholder="Nome do exame" />
                                        <input name="obs" value={examesInput.obs} onChange={handleExameChange} placeholder="Obs" />
                                        <button type="button" onClick={addExames}>+</button>
                                    </div>

                                    <div className="lista-medicamentos">
                                        {prontuario.conduta.exames_solicitados.length > 0 ? (
                                            prontuario.conduta.exames_solicitados.map((ex, i) => (
                                                <div key={i} className="item-medicamento">
                                                    <div className="info-med">
                                                        <strong>{ex.nome}</strong>
                                                        <span>Observação: {ex.obs}</span>
                                                    </div>
                                                    <button type="button" onClick={() => removeExames(i)}>Remover</button>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-muted">Nenhum exame solicitado.</p>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}

                        {abaAtiva === 'atestado' && (
                            <div className="atestado">
                                <div className="control-atestado">
                                    <label>Quantos dias:</label>
                                    <input
                                        type="number"
                                        name="conduta.atestado.dias_afastamento"
                                        value={prontuario.conduta.atestado.dias_afastamento}
                                        onChange={handlePrimitiveChange}
                                    />
                                </div>

                                <div className="control-atestado">
                                    <label>
                                        <input
                                            type="checkbox"
                                            name="conduta.atestado.cid_no_atestado"
                                            checked={prontuario.conduta.atestado.cid_no_atestado}
                                            onChange={handlePrimitiveChange}
                                        /> Imprimir CID no Atestado?
                                    </label>
                                </div>

                                {prontuario.conduta.atestado.cid_no_atestado && (
                                    <div className="control-atestado">
                                        <label>CID:</label>
                                        <input
                                            name="diagnostico.cid_principal"
                                            value={prontuario.diagnostico.cid_principal}
                                            onChange={handlePrimitiveChange}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        {abaAtiva === 'orientacoes_gerais' && (
                            <>
                                <div className="control">
                                    <label>Orientações gerais:</label>
                                    <textarea
                                        name="conduta.orientacoes_gerais"
                                        value={prontuario.conduta.orientacoes_gerais}
                                        onChange={handlePrimitiveChange}
                                        rows={3}
                                        cols={50}
                                    />
                                </div>

                                <div className="control">
                                    <label>Retorno:</label>
                                    <textarea
                                        name="conduta.retorno"
                                        value={prontuario.conduta.retorno}
                                        onChange={handlePrimitiveChange}
                                        rows={3}
                                        cols={50}
                                    />
                                </div>
                            </>
                        )}
                    </form>
                    <div className="enviar">
                        <button className="cancelar" onClick={handleClickLeaave}>Cancelar</button>
                        <button className="iniciar" onClick={handleSubmit}>Salvar</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Atendimento;