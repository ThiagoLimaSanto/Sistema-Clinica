import { useMedicos, useDeletarMedico } from "../../../../hooks/useMedicos";
import "./Admin";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import TabelaUser from "../TabelaUser";
import Input from "../../../form/Input";
import { useState } from "react";
import { useDebounce } from "../../../../hooks/useDebounce";

function ListarMedicos() {
    const { mutate: deletarMedico } = useDeletarMedico();
    const [filtro, setFiltro] = useState("");
    const filtroDebounce = useDebounce(filtro, 500);
    const { data: medicos, isLoading } = useMedicos(filtroDebounce);

  function handleChange(e) {
    setFiltro(e.target.value);
  }

  if (isLoading) return <p>Carregando...</p>;

  return (
    <section className="container">
      <div className="header">
        <h1>Gerenciamento de Médicos</h1>
        <Link className="cadastrar" to="cadastrar">
          {" "}
          <FaPlus /> Adicionar Novo Médico
        </Link>
      </div>
      <div className="filtro">
        <label>Filtro:</label>
        <Input
          className="control"
          type="text"
          name="nome"
          placeHolder="Digite o nome do médico..."
          handleOnChange={handleChange}
          value={filtro || ""}
        />
      </div>
      <TabelaUser
        data={medicos}
        deletar={deletarMedico}
        role="medico"
        filtro={filtro}
      />
    </section>
  );
}

export default ListarMedicos;
