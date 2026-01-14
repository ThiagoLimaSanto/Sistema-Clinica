const Consulta = require("../models/Consulta");
const Medico = require("../models/Medico");
const Paciente = require("../models/Paciente");
const getToken = require("../helpers/getToken");
const getUserByToken = require("../helpers/getUserByToken");
const { novaConsultaCriada } = require("../helpers/Socket.js");
const {
  addDays,
  parseISO,
  startOfDay,
  isAfter,
  isToday,
  format,
} = require("date-fns");
const ObjectId = require("mongoose").Types.ObjectId;

module.exports = class ConsultaController {
  static async listarConsultas(req, res) {
    const token = getToken(req);
    const usuarioToken = await getUserByToken(token);
    let consultas = [];
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const query = {
      status: {
        $nin: ["agendada", "finalizada", "cancelada"],
      },
    };

    if (!usuarioToken.role && usuarioToken.usuario.role === "medico") {
      query.medico = usuarioToken._id;
    }

    try {
      consultas = await Consulta.find(query)
        .populate("paciente", "nome cpf data_nascimento ")
        .populate({
          path: "medico",
          populate: { path: "usuario", select: "nome" },
        })
        .sort({
          prioridade: -1,
          data: 1,
        });

      res.status(200).json({
        total: consultas.length,
        data: consultas,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao listar consultas!" });
    }
  }

  static async listarConsultasPorID(req, res) {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }

    try {
      const consulta = await Consulta.findById(id)
        .populate("paciente", "nome cpf data_nascimento")
        .populate({
          path: "medico",
          populate: { path: "usuario", select: "nome" },
        });

      res.status(200).json({
        data: consulta,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao listar consultas!" });
    }
  }

  static async listarConsultasPorPaciente(req, res) {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }

    try {
      const consulta = await Consulta.findOne({ paciente: id })
        .populate("paciente", "nome cpf data_nascimento")
        .populate({
          path: "medico",
          populate: { path: "usuario", select: "nome" },
        });
      res.status(200).json({
        data: consulta,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao listar consultas!" });
    }
  }

  static async listarAgendas(req, res) {
    const token = getToken(req);
    const usuarioToken = await getUserByToken(token);
    const hoje = new Date();
    const amanha = startOfDay(addDays(hoje, 1));

    const query = {
      status: "agendada",
      data: { $gte: amanha },
    };

    if (!usuarioToken.role && usuarioToken.usuario.role === "medico") {
      query.medico = usuarioToken._id;
    }

    try {
      const agenda = await Consulta.find(query)
        .populate("paciente", "nome")
        .populate({
          path: "medico",
          populate: { path: "usuario", select: "nome" },
        })
        .sort({
          data: 1,
        });

      res.status(200).json({
        total: agenda.length,
        data: agenda,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao listar agendas!" });
    }
  }

  static async listarConsultasFinalizadas(req, res) {
    try {
      const consultas = await Consulta.find({ status: "finalizada" })
        .populate("paciente", "nome")
        .populate("medico", "usuario")
        .sort({
          data: 1,
        });
      res.status(200).json({
        total: consultas.length,
        data: consultas,
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Erro ao listar consultas finalizadas!" });
    }
  }

  static async gerarConsulta(req, res) {
    const { paciente, medico, valor, data, hora, prioridade, convenio } =
      req.body;

    try {
      const pacienteExiste = await Paciente.findById(paciente);
      const medicoExiste = await Medico.findById(medico);

      if (!pacienteExiste || !medicoExiste) {
        return res
          .status(404)
          .json({ message: "Paciente ou médico não encontrado!" });
      }

      const dataHoraISO = `${data.substring(0, 10)}T${hora}:00`;
      const dataConsulta = parseISO(dataHoraISO);

      if (isNaN(dataConsulta.getTime())) {
        return res.status(400).json({ message: "Data inválida!" });
      }

      let statusInicial;

      if (isToday(dataConsulta)) {
        statusInicial = "Em Espera para Triagem";
      } else if (isAfter(dataConsulta, new Date())) {
        statusInicial = "agendada";
      } else {
        statusInicial = "Em Espera para Triagem";
      }

      const dadosConsulta = {
        paciente,
        medico,
        valor,
        data: dataConsulta,
        hora: format(dataConsulta, "HH:mm"),
        prioridade,
        convenio,
        status: statusInicial,
      };

      const consulta = await Consulta.create(dadosConsulta);

      novaConsultaCriada(consulta);

      res.status(201).json({
        message: "Consulta gerada com sucesso!",
        data: consulta,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        message: "Ocorreu um erro, tente novamente!",
      });
    }
  }

  static async realizarTriagem(req, res) {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }

    const { triagem } = req.body;

    try {
      const consulta = await Consulta.findById(id);

      if (!consulta) {
        return res.status(404).json({
          message: "Consulta Não Encontrada!",
        });
      }

      consulta.triagem = {
        ...consulta.triagem,
        ...triagem,
        data_hora_triagem: new Date(),
      };

      consulta.status = "Em Espera para Atendimento";

      await consulta.save();
      novaConsultaCriada(consulta);
      res.status(200).json({
        message: "Triagem realizada com sucesso!",
        data: consulta,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "Erro ao realizar triagem!",
      });
    }
  }

  static async mudarStatusConsulta(req, res) {
    const id = req.params.id;
    const token = getToken(req);
    const usuarioToken = await getUserByToken(token);
    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }
    let statusConsulta;

    if (usuarioToken.usuario.role === "medico") {
      statusConsulta = "Em Atendimento";
    } else if (usuarioToken.usuario.role === "triagem") {
      statusConsulta = "Em Triagem";
    }

    try {
      const consulta = await Consulta.findById(id);

      if (!consulta) {
        return res.status(404).json({
          message: "Consulta Não Encontrada!",
        });
      }

      consulta.status = statusConsulta;

      await consulta.save();
      novaConsultaCriada(consulta);

      res.status(200).json({
        message: "Status da consulta alterado para Em Triagem!",
        data: consulta,
      });
    } catch (error) {
      res.status(500).json({
        message: "Erro ao mudar status da consulta!",
      });
    }
  }

  static async cancelarConsulta(req, res) {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      res.status(400).json({
        message: "ID inválido!",
      });
      return;
    }
    try {
      const consulta = await Consulta.findById(id);

      if (!consulta) {
        return res.status(404).json({ message: "Consulta não encontrada!" });
      }

      consulta.status = "cancelada";

      consulta.save();
      novaConsultaCriada(consulta);
      res.status(200).json({
        message: "Consulta cancelada com sucesso!",
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao cancelar consulta!" });
    }
  }
};
