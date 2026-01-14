const mongoose = require("../db/conn");
const { Schema } = mongoose

const Atendente = mongoose.model('Atendente', new Schema({
    usuario: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true,
        unique: true
    },
    matricula: {
        type: String,
        required: true,
        unique: true
    },
    turno: {
        type: String,
        enum: ['manha', 'tarde', 'integral'],
        required: true
    },
    coren: {
        type: String,
        unique: true,
        sparse: true,
        required: () => this.setor === 'triagem'
    }
}, {
    timestamps: true
}))

module.exports = Atendente