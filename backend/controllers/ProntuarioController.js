const Prontuario = require('../models/Prontuario')
const Consulta = require('../models/Consulta')
const ObjectId = require('mongoose').Types.ObjectId

module.exports = class ProntuarioController {

    static async listarProntuarios(req, res) {
        const id = req.params.id

        if (!ObjectId.isValid(id)) {
            res.status(400).json({
                message: 'ID inválido!'
            })
            return
        }

        try {
            const prontuario = await Prontuario.find({ paciente: id })
                .populate({
                    path: 'consulta',
                    select: 'data prioridade valor status triagem convenio',
                    populate: {
                        path: 'paciente',
                        select: 'nome cpf data_nascimento',
                    }
                })
                .populate('paciente', 'nome')
                .populate({
                    path: 'medico',
                    populate: { path: 'usuario', select: 'nome', }
                })
                .sort({ createdAt: -1 });

            res.status(200).json({
                total: prontuario.length,
                data: prontuario
            })
        } catch (error) {
            res.status(500).json({ message: 'Erro ao listar prontuários!' })
        }
    }

    static async gerarProntuario(req, res) {
        const { consulta, anamnese, exame_fisico, diagnostico, prescricao, conduta } = req.body

        try {
            const c = await Consulta.findById(consulta)

            if (!c) {
                return res.status(404).json({ message: 'Consulta não encontrada!' })
            }

            const anamneseFinal = {
                ...anamnese,
                queixa_principal: anamnese.queixa_principal || c.triagem.queixa_inicial
            }

            if (c.status === 'finalizada') {
                return res.status(422).json({ message: 'Esta consulta já foi finalizada!' })
            }

            const novoProntuario = await Prontuario.create({
                consulta: c._id,
                paciente: c.paciente,
                medico: c.medico,
                anamnese: anamneseFinal,
                exame_fisico,
                diagnostico,
                prescricao,
                conduta
            })

            c.status = 'finalizada'
            await c.save()
            res.status(201).json({
                message: 'Prontuário gerado com sucesso!',
                data: novoProntuario
            })
        } catch (error) {
            res.status(500).json({ message: 'Erro ao gerar prontuário!' })
        }
    }
}