const Usuario = require('../models/Usuario')
const Medico = require('../models/Medico')
const Atendente = require('../models/Atendente')
const Paciente = require('../models/Paciente')

const checkUsuarioEmail = async (req, res, next) => {
    const { email } = req.body

    const usuarioExiste = await Usuario.findOne({ email })
    if (usuarioExiste) {
        return res.status(409).json({ message: "Este email já está em uso!" })
    }
    next()
}

const checkAtendenteDuplicidade = async (req, res, next) => {
    const { matricula, coren } = req.body
    const query = [{matricula}]
    if (coren) query.push({ coren })

    const atendenteExiste = await Atendente.findOne({ $or: query })
    if (atendenteExiste) {
        return res.status(409).json({ message: "Atendente com esta matrícula ou coren já existe!" })
    }
    next()
}

const checkMedicoDuplicidade = async (req, res, next) => {
    const { crm } = req.body

    const medicoExiste = await Medico.findOne({ crm })
    if (medicoExiste) {
        return res.status(409).json({ message: "Este CRM já está em uso!" })
    }

    next()
}

const checkPacienteDuplicidade = async (req, res, next) => {
    const { cpf, rg } = req.body
    const query = [{cpf}, {rg}]

    const pacienteExiste = await Paciente.findOne({ $or: query })
    if (pacienteExiste) {
        return res.status(409).json({ message: "Paciente com este CPF ou RG já existe!" })
    }
    next()
}

module.exports = {
    checkAtendenteDuplicidade,
    checkUsuarioEmail,
    checkMedicoDuplicidade,
    checkPacienteDuplicidade
}