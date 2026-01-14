import Input from "./Input";
import "./Cadastrar.css";
import { useNavigate, useParams } from "react-router-dom";
import { useEditarAtendente } from "../../hooks/useAtendentes";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useEditarMedico } from "../../hooks/useMedicos";
import { useEditarPaciente } from "../../hooks/usePacientes";
import { useGetUsuarioPorId } from "../../hooks/useGetUsuarioPorId";

function Editar() {
  const { id } = useParams();
  const { role } = useLocation().state;
  const isMe = !id;

  const { data, isLoading } = useGetUsuarioPorId({
    role,
    id,
    isMe,
  });

  const { mutate: editarMedico } = useEditarMedico();
  const { mutate: atendenteEditar } = useEditarAtendente();
  const { mutate: pacienteEditar } = useEditarPaciente();
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState({});

  useEffect(() => {
    if (data) {
      setUsuario({
        nome: data.nome,
        email: data.email || "",
        telefone: data.telefone || "",
        senha: "",
        rg: data.rg || "",
        cpf: data.cpf || "",
        data_nascimento: toInputDate(data.data_nascimento) || "",
        endereco: data.endereco || "",
        matricula: data.matricula || "",
        turno: data.turno || "",
        especialidade: data.especialidade || "",
      });
    }
  }, [data]);

  function toInputDate(date) {
    if (!date) return "";

    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function handleClickLeaave(e) {
    e.preventDefault();
    navigate(-1);
  }

  function handleChange(e) {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (role === "paciente") {
      pacienteEditar({ id, ...usuario });
    } else if (role === "medico") {
      editarMedico({ id, ...usuario });
    } else {
      atendenteEditar({ id, ...usuario });
    }
  }

  if (isLoading) return <p>Carregando...</p>;

  return (
    <section className="container">
      <div>{isMe ? <h1>Perfil</h1> : <h1>Editando: {data.nome}</h1>}</div>
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <label htmlFor="nome">Nome:</label>
          <Input
            className="control"
            type="text"
            name="nome"
            placeHolder="Digite o nome do médico"
            handleOnChange={handleChange}
            value={usuario.nome || ""}
          />
          {role === "paciente" && (
            <>
              <label htmlFor="rg">RG:</label>
              <Input
                disabled={true}
                className="control"
                type="text"
                name="rg"
                handleOnChange={handleChange}
                value={usuario.rg || ""}
              />
              <label htmlFor="cpf">CPF:</label>
              <Input
                disabled={true}
                className="control"
                type="text"
                name="cpf"
                handleOnChange={handleChange}
                value={usuario.cpf || ""}
              />
              <label htmlFor="data_nascimento">Data de Nascimento:</label>
              <Input
                className="control"
                type="date"
                name="data_nascimento"
                handleOnChange={handleChange}
                value={usuario.data_nascimento || ""}
              />
              <label htmlFor="endereco">Endereço:</label>
              <Input
                className="control"
                type="text"
                name="endereco"
                handleOnChange={handleChange}
                value={usuario.endereco || ""}
              />
            </>
          )}
          {role === "medico" && (
            <>
              <label htmlFor="especialidade">Especialidade:</label>
              <Input
                className="control"
                type="text"
                name="especialidade"
                placeHolder="Digite o e-mail do médico"
                handleOnChange={handleChange}
                value={usuario.especialidade || ""}
              />
            </>
          )}
          {role === "atendente" && (
            <>
              <label htmlFor="matricula">Matrícula:</label>
              <Input
                disabled={true}
                className="control"
                type="text"
                name="matricula"
                handleOnChange={handleChange}
                value={usuario.matricula || ""}
              />
              <div className="control">
                <label htmlFor="turno">Turno:</label>
                <select
                  name="turno"
                  id="turno"
                  value={usuario.turno || "manha"}
                  onChange={handleChange}
                >
                  <option disabled>Turno</option>
                  <option value="manha">Manhã</option>
                  <option value="tarde">Tarde</option>
                  <option value="integral">Integral</option>
                </select>
              </div>
            </>
          )}
          <label htmlFor="telefone">Telefone:</label>
          <Input
            className="control"
            type="text"
            name="telefone"
            handleOnChange={handleChange}
            value={usuario.telefone || ""}
          />
          {role !== "paciente" && (
            <>
              <label htmlFor="email">E-mail:</label>
              <Input
                disabled={true}
                className="control"
                type="email"
                name="email"
                placeHolder="Digite o e-mail do médico"
                handleOnChange={handleChange}
                value={usuario.email || ""}
              />
              <label htmlFor="senha">Senha:</label>
              <Input
                className="control"
                type="password"
                name="senha"
                placeHolder="Digite uma senha"
                handleOnChange={handleChange}
                value={usuario.senha || ""}
              />
            </>
          )}
          <div className="button">
            <button onClick={handleClickLeaave}>Cancelar</button>
            <input type="submit" value="Editar" />
          </div>
        </form>
      </div>
    </section>
  );
}

export default Editar;
