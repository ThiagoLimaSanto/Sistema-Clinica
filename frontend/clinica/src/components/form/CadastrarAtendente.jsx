import { useState } from "react";
import Input from "./Input";
import "./Cadastrar.css"
import { useCadastrarAtendente } from "../../hooks/useAtendentes";
import { useNavigate } from "react-router-dom";

function CadastrarAtendente() {
    const [coren, setCoren] = useState(false)
    const [atendente, setAtendente] = useState({ ativo: true, turno: "manha", role: "recepcao" });
    
    const { mutate: cadastrarAtendente } = useCadastrarAtendente();
    const navigate = useNavigate()

    function handleClickLeaave(e) {
        e.preventDefault()
        navigate(-1)
    }

    function handleChange(e) {
        setAtendente({
            ...atendente,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()
        cadastrarAtendente(atendente)
    }

    return (
        <section className="container">
            <div>
                <h1>Cadastrar Uma Nova Atendente</h1>
            </div>
            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="nome">Nome:</label>
                    <Input
                        className="control"
                        type="text"
                        name="nome"
                        placeHolder="Digite o nome do atendente"
                        handleOnChange={handleChange}
                        value={atendente.nome || ""}
                    />
                    <label htmlFor="email">E-mail:</label>
                    <Input
                        className="control"
                        type="email"
                        name="email"
                        placeHolder="Digite o e-mail do atendente"
                        handleOnChange={handleChange}
                        value={atendente.email || ""}
                    />
                    <label htmlFor="telefone">Telefone:</label>
                    <Input
                        className="control"
                        type="text"
                        name="telefone"
                        placeHolder="Digite o telefone do atendente"
                        handleOnChange={handleChange}
                        value={atendente.telefone || ""}
                    />
                    <label htmlFor="matricula">Matrícula:</label>
                    <Input
                        className="control"
                        type="text"
                        name="matricula"
                        placeHolder="Digite a matricula do atendente"
                        handleOnChange={handleChange}
                        value={atendente.matricula || ""}
                    />
                    <label htmlFor="senha">Senha:</label>
                    <Input
                        className="control"
                        type="password"
                        name="senha"
                        placeHolder="Digite uma senha"
                        handleOnChange={handleChange}
                        value={atendente.senha || ""}
                    />
                    <div className="control">
                        <label htmlFor="turno">Turno:</label>
                        <select
                            name="turno"
                            id="turno"
                            value={atendente.turno || "manha"}
                            onChange={handleChange}
                        >
                            <option disabled>Turno</option>
                            <option value="manha">Manhã</option>
                            <option value="tarde">Tarde</option>
                            <option value="integral">Integral</option>
                        </select>
                    </div>
                    <div className="control role">
                        <label htmlFor="role">Função:</label>
                        <select
                            name="role"
                            id="role"
                            value={atendente.role || "recepcao"}
                            onChange={handleChange}
                        >
                            <option disabled>Atendente</option>
                            <option value="recepcao" onClick={() => { setCoren(false) }}>Recepção</option>
                            <option value="triagem" onClick={() => { setCoren(true) }}>Triagem</option>
                        </select>
                    </div>
                    {coren && <>
                        <label htmlFor="coren">Coren:</label>
                        <Input
                            className="control"
                            type="text"
                            name="coren"
                            placeHolder="Digite o Coren"
                            handleOnChange={handleChange}
                            value={atendente.coren || ""}
                        /></>}
                    <div className="button">
                        <button onClick={handleClickLeaave}>Cancelar</button>
                        <input type="submit" value="Cadastrar" />
                    </div>
                </form>
            </div >
        </section >
    )
}

export default CadastrarAtendente;