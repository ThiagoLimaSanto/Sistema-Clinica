const { log } = require("console");
const Paciente = require("../models/Paciente");

const ObjectId = require("mongoose").Types.ObjectId;

module.exports = class PacienteController {
  static async listarPacientes(req, res) {
    const { nome } = req.query;

    try {
      let query = {};

      if (nome) {
        query.nome = { $regex: nome, $options: "i" };
      }

      const pacientes = await Paciente.find(query);

      res.status(200).json({
        total: pacientes.length,
        data: pacientes,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao listar pacientes!" });
    }
  }

  static async listarPacientesPorId(req, res) {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }

    try {
      const paciente = await Paciente.findById(id);

      res.status(200).json({
        data: paciente,
      });
    } catch (error) {
      res.status(404).json({ message: "Paciente não encontrado!" });
    }
  }

  static async cadastrar(req, res) {
    const { nome, cpf, rg, data_nascimento, telefone, endereco } = req.body;

    try {
      await Paciente.create({
        nome,
        cpf,
        rg,
        endereco,
        data_nascimento,
        telefone,
        ativo: true,
      });

      res.status(201).json({
        message: "Paciente cadastrado com sucesso!",
      });
    } catch (error) {
      return res.status(500).json({
        message: "Ocorreu um erro, tente novamente",
      });
    }
  }

  static async editarPaciente(req, res) {
    const { nome, cpf, rg, data_nascimento, telefone, endereco } = req.body;
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }
    try {
      const paciente = await Paciente.findOne({ _id: id });

      if (!paciente) {
        return res.status(404).json({ message: "Paciente não encontrado!" });
      }

      paciente.nome = nome;
      paciente.cpf = cpf;
      paciente.rg = rg;
      paciente.data_nascimento = data_nascimento;
      paciente.telefone = telefone;
      paciente.endereco = endereco;

      await paciente.save();

      res.status(200).json({
        message: "Paciente atualizado com sucesso!",
      });
    } catch (error) {
      return res.status(500).json({
        message: "Ocorreu um erro, tente novamente!",
      });
    }
  }

  static async inativarPaciente(req, res) {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }
    try {
      const paciente = await Paciente.findOne({ _id: id, ativo: true });

      if (!paciente) {
        return res.status(404).json({ message: "Paciente não encontrado!" });
      }

      paciente.ativo = false;

      await paciente.save();
      res.status(200).json({
        message: "Paciente inativado com sucesso!",
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao inativar paciente!" });
    }
  }

  static async ativarPaciente(req, res) {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }
    try {
      const paciente = await Paciente.findOne({ _id: id, ativo: false });

      if (!paciente) {
        return res.status(404).json({ message: "Paciente não encontrado!" });
      }

      paciente.ativo = true;

      await paciente.save();
      res.status(200).json({
        message: "Paciente ativado com sucesso!",
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao ativar paciente!" });
    }
  }
};
