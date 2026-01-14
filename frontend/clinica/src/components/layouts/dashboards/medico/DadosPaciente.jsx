const DadosPaciente = ({ data, convenio }) => {

  const paciente = data?.data?.paciente || data?.data;

  const convenioNome = convenio ? convenio : data?.data?.convenio;

  console.log(convenioNome);
  

  const dataNascimentoFormatada = paciente.data_nascimento
    ? new Date(paciente.data_nascimento).toLocaleDateString("pt-BR")
    : "-";

  return (
    <div className="dados-paciente">
      <div className="item-paciente">
        <p>Paciente:</p>
        <p>{paciente.nome}</p>
      </div>
      <div className="item-paciente">
        <p>CPF:</p>
        <p>{paciente.cpf}</p>
      </div>
      <div className="item-paciente">
        <p>Data Nasc.:</p>
        <p>{dataNascimentoFormatada}</p>
      </div>
      <div className="item-paciente">
        <p>Convênio:</p>
        <p>{convenioNome || "-------------"}</p>
      </div>
    </div>
  );
};
export default DadosPaciente;
