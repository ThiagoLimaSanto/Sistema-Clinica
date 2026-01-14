const mongoose = require("../db/conn");
const { Schema } = mongoose;

const Prontuario = mongoose.model('Prontuario', new Schema({
    consulta: {
        type: Schema.Types.ObjectId,
        ref: 'Consulta',
        required: true,
        unique: true
    },
    paciente: {
        type: Schema.Types.ObjectId,
        ref: 'Paciente',
        required: true
    },
    medico: {
        type: Schema.Types.ObjectId,
        ref: 'Medico',
        required: true
    },

    anamnese: {
        queixa_principal: { type: String },
        historia_molestia_atual: { type: String },
        historico_familiar: { type: String },
        habitos_vida: { type: String },
        medicamentos_em_uso: { type: String }
    },

    exame_fisico: {
        observacao_geral: { type: String },
        aparelho_respiratorio: { type: String },
        aparelho_cardiovascular: { type: String },
        abdomen: { type: String },
        neurologico: { type: String },
        outros_achados: { type: String }
    },

    diagnostico: {
        hipoteses: [{ type: String }],
        cid_principal: { type: String },
        cid_secundario: { type: String },
        tipo: { type: String, enum: ['Suspeita', 'Confirmado'], default: 'Suspeita' }
    },
    conduta: {
        prescricao_medicamentos: [{ 
            nome: String,
            dosagem: String,
            frequencia: String,
            duracao: String
        }],

        exames_solicitados: [{ 
            nome: String,
            obs: String
        }],

        atestado: {
            dias_afastamento: { type: Number },
            cid_no_atestado: { type: Boolean, default: false }
        },

        orientacoes_gerais: { type: String }, 
        retorno: { type: String }
    }
}, { timestamps: true }));

module.exports = Prontuario;