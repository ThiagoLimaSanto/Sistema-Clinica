import { useState } from "react";
import Input from "./Input";
import "./Cadastrar.css"
import { useCadastrarMedico } from "../../hooks/useMedicos";
import { useNavigate } from "react-router-dom";

function CadastrarMedico() {
    const [medico, setMedico] = useState({})
    const { mutate: cadastrarMedico } = useCadastrarMedico();
    const navigate = useNavigate()

    function handleClickLeaave(e){
        e.preventDefault()
        navigate(-1)
    }

    function handleChange(e) {
        setMedico({
            ...medico,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()
        cadastrarMedico(medico)
    }

    return (
        <section className="container">
            <div>
                <h1>Cadastrar Um Novo Médico</h1>
            </div>
            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="nome">Nome:</label>
                    <Input
                        className="control"
                        type="text"
                        name="nome"
                        placeHolder="Digite o nome do médico"
                        handleOnChange={handleChange}
                        value={medico.nome || ""}
                    />
                    <label htmlFor="email">E-mail:</label>
                    <Input
                        className="control"
                        type="email"
                        name="email"
                        placeHolder="Digite o e-mail do médico"
                        handleOnChange={handleChange}
                        value={medico.email || ""}
                    />
                    <label htmlFor="telefone">Telefone:</label>
                    <Input
                        className="control"
                        type="text"
                        name="telefone"
                        placeHolder="Digite o telefone do médico"
                        handleOnChange={handleChange}
                        value={medico.telefone || ""}
                    />
                    <label htmlFor="crm">CRM:</label>
                    <Input
                        className="control"
                        type="text"
                        name="crm"
                        placeHolder="Digite o crm do médico"
                        handleOnChange={handleChange}
                        value={medico.crm || ""}
                    />
                    <label htmlFor="especialidade">Especialidade:</label>
                    <Input
                        className="control"
                        type="text"
                        name="especialidade"
                        placeHolder="Digite a especialidade do médico"
                        handleOnChange={handleChange}
                        value={medico.especialidade || ""}
                    />
                    <label htmlFor="senha">Senha:</label>
                    <Input
                        className="control"
                        type="password"
                        name="senha"
                        placeHolder="Digite uma senha"
                        handleOnChange={handleChange}
                        value={medico.senha || ""}
                    />
                    <div className="button">
                        <button onClick={handleClickLeaave}>Cancelar</button>
                        <input type="submit" value="Cadastrar" />
                    </div>
                </form>
            </div>
        </section >
    )
}

export default CadastrarMedico;