const mongoose = require("../db/conn");
const { Schema } = mongoose;

const Consulta = mongoose.model(
  "Consulta",
  new Schema(
    {
      paciente: {
        type: Schema.Types.ObjectId,
        ref: "Paciente",
        required: true,
      },
      medico: {
        type: Schema.Types.ObjectId,
        ref: "Medico",
        required: true,
      },
      data: {
        type: Date,
        required: true,
      },
      hora: {
        type: String,
        required: true,
      },
      prioridade: {
        type: String,
        enum: ["1", "2", "3"],
        default: "1",
      },
      status: {
        type: String,
        enum: [
          "agendada",
          "Em Espera para Triagem",
          "Em Triagem",
          "Em Espera para Atendimento",
          "Em Atendimento",
          "finalizada",
          "cancelada",
        ],
        required: true,
        default: "agendada",
      },
      convenio: {
        type: String,
        default: "Particular",
      },
      triagem: {
        responsavel: { type: Schema.Types.ObjectId, ref: "Atendente" },
        pressao_arterial: { type: String },
        temperatura: { type: Number },
        peso: { type: Number },
        altura: { type: Number },
        saturacao_o2: { type: Number },
        glicemia: { type: Number },
        alergias_informadas: [{ type: String }],
        queixa_inicial: { type: String },
        data_hora_triagem: { type: Date },
      },
    },
    {
      timestamps: true,
    }
  )
);

module.exports = Consulta;
