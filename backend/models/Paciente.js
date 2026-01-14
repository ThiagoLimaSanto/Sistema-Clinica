const mongoose = require("../db/conn");
const { Schema } = mongoose

const Paciente = mongoose.model('Paciente', new Schema({
    nome: { type: String, required: true },
    cpf: { type: String, required: true, unique: true },
    data_nascimento: { type: Date, required: true },
    rg: { type: String, required: true },
    telefone: { type: String, required: true },
    endereco: { type: String, required: true },
    ativo: { type: Boolean, default: true }
}))

module.exports = Paciente