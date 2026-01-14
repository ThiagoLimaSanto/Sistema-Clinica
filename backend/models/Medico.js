const mongoose = require("../db/conn");
const { Schema } = mongoose

const Medico = mongoose.model('Medico', new Schema({
    usuario: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true,
        unique: true
    },
    crm: {
        type: String,
        required: true,
        unique: true
    },
    especialidade: {
        type: String,
        required: true,
    }
}, {
    timestamps: true
}))

module.exports = Medico