const Atendente = require("../models/Atendente");
const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");
const getToken = require("../helpers/getToken");
const createUsuarioToken = require("../helpers/createUsuarioToken");
const getUserByToken = require("../helpers/getUserByToken");

const ObjectId = require("mongoose").Types.ObjectId;

module.exports = class AtendenteController {
  static async listarAtendentes(req, res) {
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

      const usuariosIds = usuarios.map((u) => u._id);

      const atendentes = await Atendente.find({
        usuario: { $in: usuariosIds },
      }).populate("usuario", "nome email telefone ativo role");

      res.status(200).json({
        total: atendentes.length,
        data: atendentes,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao listar atendentes!" });
    }
  }

  static async listarAtendentesPorId(req, res) {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }
    try {
      const atendente = await Atendente.findById(id).populate(
        "usuario",
        "nome email telefone ativo role"
      );
      res.status(200).json({
        data: atendente,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao procurar atendente!" });
    }
  }

  static async cadastrar(req, res) {
    let { nome, email, senha, role, telefone, matricula, turno, coren } =
      req.body;

    if (role === "triagem") {
      if (!coren) {
        res.status(422).json({
          message: "O Coren é obrigatório!",
        });
        return;
      }
    }
    if (!coren || coren.trim() === "") {
      coren = undefined;
    }

    try {
      const salt = await bcrypt.genSalt(12);
      const senhaHash = await bcrypt.hash(senha, salt);

      const usuario = await Usuario.create({
        nome,
        email,
        senha: senhaHash,
        telefone,
        ativo: true,
        role,
      });

      await Atendente.create({
        usuario: usuario._id,
        matricula,
        coren,
        turno,
      });

      res.status(201).json({
        message: "Atendente cadastrado com sucesso!",
      });
    } catch (error) {
      res.status(500).json({
        message: "Ocorreu um erro, tente novamente mais tarde!",
      });
    }
  }

  static async login(req, res) {
    const { email, senha } = req.body;

    if (!email || !senha) {
      res.status(422).json({
        message: "Os campos são obrigatórios!",
      });
      return;
    }

    const usuario = await Usuario.findOne({ email });

    if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
      res.status(404).json({
        message: "Email ou senha inválida!",
      });
      return;
    }

    await Atendente.findOne({ usuario: usuario.id });

    if (!usuario.ativo)
      return res.status(401).json({
        message: "Acesso negado! O atendente está inativo.",
      });

    const atendenteToken = {
      _id: usuario._id,
      nome: usuario.nome,
      role: usuario.role,
    };

    await createUsuarioToken(atendenteToken, req, res);
  }

  static async editarAtendente(req, res) {
    const { nome, email, senha, turno, telefone } = req.body;
    const token = getToken(req);
    const atendenteToken = await getUserByToken(token);

    const idTarget = req.params.id ? req.params.id : atendenteToken._id;
    try {
      const usuarioExiste = await Usuario.findOne({ email });

      const atendente = await Atendente.findOne({ _id: idTarget });

      const usuario = await Usuario.findById(atendente.usuario);

      if (
        usuarioExiste &&
        usuarioExiste._id.toString() !== usuario._id.toString()
      ) {
        return res.status(409).json({ message: "E-mail já está em uso!" });
      }

      usuario.nome = nome;
      usuario.email = email;
      usuario.telefone = telefone;
      atendente.turno = turno;

      if (senha && senha.trim().length > 0) {
        const salt = await bcrypt.genSalt(12);
        usuario.senha = await bcrypt.hash(senha, salt);
      }

      await Promise.all([usuario.save(), atendente.save()]);

      res.status(200).json({
        message: "Usuário atualizado com sucesso!",
      });
    } catch (error) {
      return res.status(500).json({
        message: "Ocorreu um erro, tente novamente!",
      });
    }
  }

  static async deletarAtendente(req, res) {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }

    try {
      const atendente = await Atendente.findById(id);

      if (!atendente) {
        return res.status(404).json({ message: "Atendente não encontrado!" });
      }

      const usuario = await Usuario.findById(atendente.usuario);

      await Promise.all([
        Atendente.findByIdAndDelete(id),
        Usuario.findByIdAndDelete(usuario._id),
      ]);
      res.status(200).json({
        message: "Atendente deletado com sucesso!",
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao deletar Atendente!" });
    }
  }
};
