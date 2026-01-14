const PDFDocument = require('pdfkit')
const Consulta = require('../models/Consulta')
const fs = require('fs')
const path = require('path')

module.exports = class RelatorioController {
    static async gerarRelatorioConsultas(req, res) {
        const { inicio, fim } = req.query

        try {
            const consultas = await Consulta.find({
                createdAt: { $gte: new Date(inicio), $lte: new Date(fim) }
            })
                .populate('paciente', 'nome')
                .populate({
                    path: 'medico',
                    populate: { path: 'usuario', select: 'nome' }
                })
                .sort({ createdAt: 1 })

            if (!consultas.length) {
                return res.status(404).json({ message: 'Nenhuma consulta encontrada!' })
            }

            const doc = new PDFDocument({ margin: 50 })
            const fileName = `relatorio_consultas_${Date.now()}.pdf`
            const filePath = path.join(__dirname, '..', 'relatorios', fileName)

            doc.pipe(fs.createWriteStream(filePath))

            doc
                .fontSize(18)
                .text('Clínica Saúde & Vida', { align: 'center' })
                .moveDown(0.5)
                .fontSize(14)
                .text('Relatório de Consultas', { align: 'center' })
                .moveDown()
                .fontSize(10)
                .text(`Período: ${inicio} até ${fim}`)
                .moveDown(1)

            consultas.forEach((c, i) => {
                doc
                    .fontSize(12)
                    .text(`Consulta #${i + 1}`)
                    .fontSize(10)
                    .text(`Paciente: ${c.paciente?.nome}`)
                    .text(`Médico: ${c.medico?.usuario?.nome}`)
                    .text(`Prioridade: ${c.prioridade}`)
                    .text(`Data: ${new Date(c.createdAt).toLocaleString()}`)
                    .moveDown()
            })

            doc.end()

            doc.on('finish', () => {
                res.download(filePath, fileName, (err) => {
                    if (err) console.error(err)
                    fs.unlinkSync(filePath)
                })
            })
            res.status(200).json({ message: 'Relatório gerado com sucesso!' })
        } catch (error) {
            console.error(error)
            res.status(500).json({ message: 'Erro ao gerar relatório!' })
        }
    }
}