import { useState } from "react";
import Input from "./Input";
import "./Cadastrar.css"
import { useCadastrarPaciente } from "../../hooks/usePacientes";
import { useNavigate } from "react-router-dom";

function CadastrarPaciente() {
    const [paciente, setPaciente] = useState({ ativo: true })
    const { mutate: cadastrarPaciente } = useCadastrarPaciente();
    const navigate = useNavigate()

    function handleClickLeaave(e) {
        e.preventDefault()
        navigate(-1)
    }

    function handleChange(e) {
        setPaciente({
            ...paciente,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()
        cadastrarPaciente(paciente)
    }

    return (
        <section className="container">
            <div>
                <h1>Cadastrar Um Novo Paciente</h1>
            </div>
            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <input
                        type="hidden"
                        name="ativo"
                        value={paciente.ativo}
                    />
                    <label htmlFor="nome">Nome:</label>
                    <Input
                        className="control"
                        type="text"
                        name="nome"
                        placeHolder="Digite o nome do paciente"
                        handleOnChange={handleChange}
                        value={paciente.nome || ""}
                    />
                    <label htmlFor="data_nascimento">Data de Nascimento:</label>
                    <Input
                        className="control"
                        type="date"
                        name="data_nascimento"
                        handleOnChange={handleChange}
                        value={paciente.data_nascimento || ""}
                    />
                    <label htmlFor="rg">RG:</label>
                    <Input
                        className="control"
                        type="text"
                        name="rg"
                        placeHolder="Digite o RG do paciente"
                        handleOnChange={handleChange}
                        value={paciente.rg || ""}
                    />
                    <label htmlFor="email">CPF:</label>
                    <Input
                        className="control"
                        type="text"
                        name="cpf"
                        placeHolder="Digite o cpf do paciente"
                        handleOnChange={handleChange}
                        value={paciente.cpf || ""}
                    />
                    <label htmlFor="telefone">Telefone:</label>
                    <Input
                        className="control"
                        type="text"
                        name="telefone"
                        placeHolder="Digite o telefone do paciente"
                        handleOnChange={handleChange}
                        value={paciente.telefone || ""}
                    />
                    <label htmlFor="endereco">Endereço:</label>
                    <Input
                        className="control"
                        type="text"
                        name="endereco"
                        placeHolder="Digite o endereco do paciente"
                        handleOnChange={handleChange}
                        value={paciente.endereco || ""}
                    />
                    <div className="button">
                        <button onClick={handleClickLeaave}>Cancelar</button>
                        <input type="submit" value="Cadastrar" />
                    </div>
                </form>
            </div >
        </section >
    )
}

export default CadastrarPaciente;