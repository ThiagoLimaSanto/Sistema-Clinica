const Usuario = require("../models/Usuario");

const bcrypt = require("bcrypt");
const createUsuarioToken = require("../helpers/createUsuarioToken");
const getToken = require("../helpers/getToken");
const getUserByToken = require("../helpers/getUserByToken");

module.exports = class UsuarioController {
  static async checkUser(req, res) {
    let currentUser;

    if (req.usuario) {
      currentUser = await Usuario.findById(req.usuario._id).select("-senha");
    } else {
      currentUser = null;
    }
    res.status(200).json(currentUser);
  }

  static async me(req, res) {
    try {
      const token = getToken(req);
      const usuarioToken = await getUserByToken(token);
      return res.status(200).json({ data: usuarioToken });
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Ocorreu um erro, tente novamente!" });
    }
  }

  static async register(req, res) {
    const { nome, email, senha, role, telefone } = req.body;

    try {
      const salt = await bcrypt.genSalt(12);
      const senhaHash = await bcrypt.hash(senha, salt);

      const usuario = new Usuario({
        nome,
        email,
        senha: senhaHash,
        telefone,
        ativo: true,
        role,
      });

      await usuario.save();

      res.status(201).json({
        message: "Usuário cadastrado com sucesso!",
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Ocorreu um erro, tente novamente mais tarte!" });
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

    await createUsuarioToken(usuario, req, res);
  }

  static async logout(req, res) {
    res.clearCookie("token", {
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });

    res.status(200).json({ message: "Logout realizado com sucesso!" });
  }
};
