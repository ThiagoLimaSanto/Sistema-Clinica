const jwt = require('jsonwebtoken')

const Usuario = require('../models/Usuario')
const Medico = require('../models/Medico')
const Atendente = require('../models/Atendente')

const getUserByToken = async (token) => {

    try {
        const decoded = jwt.verify(token, "secret")
        if (decoded.role === 'medico') {
            const medico = await Medico.findOne({ usuario: decoded._id }).populate('usuario', 'nome email telefone role')
            return medico
        }
        if (decoded.role === 'recepcao' || decoded.role === 'triagem') {
            const atendente = await Atendente.findOne({ usuario: decoded._id }).populate('usuario', 'nome email telefone role')
            return atendente
        }
        const usuario = await Usuario.findById(decoded._id).select('-senha')

        return usuario
    } catch (error) {
        return
    }
}

module.exports = getUserByToken