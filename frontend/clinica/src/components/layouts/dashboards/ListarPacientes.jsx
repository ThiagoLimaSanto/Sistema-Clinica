import { useListarPacientes } from "../../../hooks/usePacientes";
import "./Usuarios.css";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { useContext, useState } from "react";
import { Context } from "../../../context/UserContext";
import { useDeletarPaciente } from "../../../hooks/usePacientes";
import TabelaUser from "./TabelaUser";
import Input from "../../form/Input";
import { useDebounce } from "../../../hooks/useDebounce";

function ListarPacientes() {
  const [filtro, setFiltro] = useState("");
  const filtroDebounce = useDebounce(filtro, 500);
  const { data: pacientes, isLoading } = useListarPacientes(filtroDebounce);
  const { user } = useContext(Context);
  const { mutate: deletarPaciente } = useDeletarPaciente();

  function handleChange(e) {
    setFiltro(e.target.value);
  }

  if (isLoading) return <p>Carregando...</p>;

  return (
    <section className="container">
      <div className="header">
        <h1>Pacientes Cadastrados</h1>
        {user.role === "recepcao" && (
          <Link className="cadastrar" to={`cadastrar`}>
            {" "}
            <FaPlus /> Adicionar Novo Paciente
          </Link>
        )}
      </div>
      <div className="filtro">
        <label>Filtro:</label>
        <Input
          className="control"
          type="text"
          name="nome"
          placeHolder="Digite o nome do paciente..."
          handleOnChange={handleChange}
          value={filtro || ""}
        />
      </div>
      <TabelaUser
        data={pacientes}
        deletar={deletarPaciente}
        user={user}
        role="paciente"
      />
    </section>
  );
}

export default ListarPacientes;
