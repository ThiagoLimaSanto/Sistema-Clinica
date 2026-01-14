const mongoose = require("../db/conn");
const { Schema } = mongoose

const Usuario = mongoose.model('Usuario',
    new Schema({
        nome: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        telefone: {
            type: String,
            required: true,
        },
        senha: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['admin', 'medico', 'recepcao', 'triagem'],
            required: true,
        },
        ativo: {
            type: Boolean,
            default: true
        }
    })
)

module.exports = Usuario