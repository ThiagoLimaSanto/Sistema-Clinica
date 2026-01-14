const router = require("express").Router();
const PacienteController = require("../controllers/PacienteController");

const verifyToken = require("../middleware/verifyToken");
const { checkTokenRole } = require("../middleware/verifyTokenRole");

const { validarPaciente } = require("../middleware/ValidacaoCampos");
const {
  checkPacienteDuplicidade,
} = require("../middleware/ValidarDuplicidade");

router.get(
  "/listarpacientes",
  verifyToken,
  checkTokenRole(["recepcao", "admin", "medico"]),
  PacienteController.listarPacientes
);
router.get(
  "/:id",
  verifyToken,
  checkTokenRole(["medico", "admin", "recepcao"]),
  PacienteController.listarPacientesPorId
);
router.post(
  "/cadastrar",
  verifyToken,
  checkTokenRole(["recepcao"]),
  validarPaciente,
  checkPacienteDuplicidade,
  PacienteController.cadastrar
);
router.patch(
  "/editar/:id",
  verifyToken,
  checkTokenRole(["recepcao", "admin"]),
  validarPaciente,
  PacienteController.editarPaciente
);
router.patch(
  "/inativar/:id",
  verifyToken,
  checkTokenRole(["recepcao", "admin"]),
  PacienteController.inativarPaciente
);
router.patch(
  "/ativar/:id",
  verifyToken,
  checkTokenRole(["recepcao", "admin"]),
  PacienteController.ativarPaciente
);

module.exports = router;
