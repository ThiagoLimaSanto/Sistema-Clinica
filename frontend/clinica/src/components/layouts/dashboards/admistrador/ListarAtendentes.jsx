import { useAtendentes } from "../../../../hooks/useAtendentes";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { useDeletarAtendente } from "../../../../hooks/useAtendentes";
import TabelaUser from "../TabelaUser";
import { useDebounce } from "../../../../hooks/useDebounce";
import { useState } from "react";
import Input from "../../../form/Input";

function ListarAtendentes() {
  const [filtro, setFiltro] = useState("");
  const filtroDebounce = useDebounce(filtro, 500);
  const { data: atendentes, isLoading } = useAtendentes(filtroDebounce);
  const { mutate: deletarAtendente } = useDeletarAtendente();

  function handleChange(e) {
    setFiltro(e.target.value);
  }

  if (isLoading) return <p>Carregando...</p>;

  return (
    <section className="container">
      <div className="header">
        <h1>Gerenciamento de Atendentes</h1>
        <Link className="cadastrar" to="cadastrar">
          {" "}
          <FaPlus /> Adicionar Novo Atendente
        </Link>
      </div>
      <div className="filtro">
        <label>Filtro:</label>
        <Input
          className="control"
          type="text"
          name="nome"
          placeHolder="Digite o nome do atendente..."
          handleOnChange={handleChange}
          value={filtro || ""}
        />
      </div>
      <TabelaUser
        data={atendentes}
        deletar={deletarAtendente}
        role="atendente"
      />
    </section>
  );
}

export default ListarAtendentes;
