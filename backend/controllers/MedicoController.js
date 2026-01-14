const Medico = require("../models/Medico");
const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");

const createUsuarioToken = require("../helpers/createUsuarioToken");
const getToken = require("../helpers/getToken");
const getUserByToken = require("../helpers/getUserByToken");
const { log } = require("console");

const ObjectId = require("mongoose").Types.ObjectId;

module.exports = class MedicoController {
  static async listarMedicos(req, res) {
  const { nome } = req.query;

  try {
    let filtroUsuario = {};

    if (nome) {
      filtroUsuario.nome = { $regex: nome, $options: "i" };
    }

    const usuarios = await Usuario.find(filtroUsuario).select("_id");

    if (usuarios.length === 0) {
      return res.status(200).json({
        total: 0,
        data: [],
      });
    }

    const usuariosIds = usuarios.map(u => u._id);

    const medicos = await Medico.find({
      usuario: { $in: usuariosIds },
    }).populate("usuario", "nome email telefone ativo role");

    res.status(200).json({
      total: medicos.length,
      data: medicos,
    });
  } catch (error) {
    res.status(500).json({ message: "Erro ao listar médicos!" });
  }
}

  static async listarMedicoPorId(req, res) {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }

    try {
      const medico = await Medico.findById(id).populate(
        "usuario",
        "nome email telefone ativo role"
      );
      res.status(200).json({
        data: medico,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao procurar médico!" });
    }
  }

  static async cadastrar(req, res) {
    const { nome, email, senha, telefone, crm, especialidade } = req.body;

    try {
      const salt = await bcrypt.genSalt(12);
      const senhaHash = await bcrypt.hash(senha, salt);

      const usuario = await Usuario.create({
        nome,
        email,
        telefone,
        senha: senhaHash,
        ativo: true,
        role: "medico",
      });

      await Medico.create({
        usuario: usuario._id,
        crm,
        especialidade,
      });

      res.status(201).json({
        message: "Médico cadastrado com sucesso!",
      });
    } catch (error) {
      return res.status(500).json({
        message: "Ocorreu um erro, tente novamente mais tarde!",
      });
    }
  }

  static async login(req, res) {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(422).json({
        message: "Os campos são obrigatórios!",
      });
    }

    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(404).json({
        message: "Usuário não encontrado!",
      });
    }
    if (!usuario.ativo)
      return res.status(401).json({
        message: "Acesso negado! O médico está inativo.",
      });

    const perfilMedico = await Medico.findOne({ usuario: usuario._id });
    if (!perfilMedico) {
      return res.status(404).json({
        message: "Usuário não é médico!",
      });
    }

    if (!(await bcrypt.compare(senha, usuario.senha))) {
      res.status(404).json({
        message: "Email ou senha inválida!",
      });
      return;
    }

    const medicoToken = {
      _id: perfilMedico._id,
      usuarioID: usuario._id,
      nome: usuario.nome,
      role: usuario.role,
    };

    await createUsuarioToken(medicoToken, req, res);
  }

  static async editarMedico(req, res) {
    const { nome, email, telefone, especialidade, senha } = req.body;
    const token = getToken(req);
    const usuarioToken = await getUserByToken(token);
    const idTarget = req.params.id ? req.params.id : usuarioToken._id;
    try {
      const usuarioExiste = await Usuario.findOne({ email });

      const medico = await Medico.findOne({ _id: idTarget });

      if (!medico) {
        return res.status(404).json({ message: "Médico não encontrado!" });
      }

      const usuario = await Usuario.findOne({ _id: medico.usuario });

      if (
        usuarioExiste &&
        usuarioExiste._id.toString() !== usuario._id.toString()
      ) {
        return res.status(409).json({ message: "E-mail já está em uso!" });
      }

      usuario.nome = nome;
      usuario.email = email;
      usuario.telefone = telefone;
      usuario.especialidade = especialidade;

      if (senha && senha.trim().length > 0) {
        const salt = await bcrypt.genSalt(12);
        usuario.senha = await bcrypt.hash(senha, salt);
      }

      await Promise.all([usuario.save()]);

      res.status(200).json({
        message: "Usuário atualizado com sucesso!",
      });
    } catch (error) {
      return res.status(500).json({
        message: "Ocorreu um erro, tente novamente!",
      });
    }
  }

  static async deletarMedico(req, res) {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }

    try {
      const medico = await Medico.findById(id);

      if (!medico) {
        return res.status(404).json({ message: "Médico não encontrado!" });
      }

      await Medico.findByIdAndDelete(id);

      if (medico.usuario) {
        await Usuario.findByIdAndDelete(medico.usuario);
      }

      res.status(200).json({
        message: "Médico deletado com sucesso!",
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao deletar médico!" });
    }
  }
};
