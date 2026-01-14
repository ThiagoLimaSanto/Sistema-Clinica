const router = require("express").Router();
const ConsultaController = require("../controllers/ConsultaController");
const { validarConsulta } = require("../middleware/ValidacaoCampos");
const verifyToken = require("../middleware/verifyToken");
const { checkTokenRole } = require("../middleware/verifyTokenRole");

router.get(
  "/listarconsultas",
  verifyToken,
  checkTokenRole(["medico", "admin", "recepcao", "triagem"]),
  ConsultaController.listarConsultas
);
router.get(
  "/listarconsultas/:id",
  verifyToken,
  checkTokenRole(["medico", "admin", "recepcao", "triagem"]),
  ConsultaController.listarConsultasPorID
);
router.get(
  "/listarconsultasporpaciente/:id",
  verifyToken,
  checkTokenRole(["medico", "admin", "recepcao", "triagem"]),
  ConsultaController.listarConsultasPorPaciente
);
router.get(
  "/listaragendas",
  verifyToken,
  checkTokenRole(["medico", "admin", "recepcao", "triagem"]),
  ConsultaController.listarAgendas
);
router.get(
  "/finalizadas",
  verifyToken,
  checkTokenRole(["medico", "admin", "recepcao"]),
  ConsultaController.listarConsultasFinalizadas
);
router.post(
  "/gerar",
  verifyToken,
  checkTokenRole(["recepcao"]),
  validarConsulta,
  ConsultaController.gerarConsulta
);
router.patch(
  "/cancelar/:id",
  verifyToken,
  checkTokenRole(["recepcao", "medico", "triagem"]),
  ConsultaController.cancelarConsulta
);
router.patch(
  "/statustriagem/:id",
  verifyToken,
  checkTokenRole(["medico", "triagem"]),
  ConsultaController.mudarStatusConsulta
);
router.patch(
  "/realizartriagem/:id",
  verifyToken,
  checkTokenRole(["triagem"]),
  ConsultaController.realizarTriagem
);

module.exports = router;
