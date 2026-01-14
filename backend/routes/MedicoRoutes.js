const router = require("express").Router();
const MedicoController = require("../controllers/MedicoController");

const verifyToken = require("../middleware/verifyToken");
const { checkTokenRole } = require("../middleware/verifyTokenRole");

const { validarUsuario } = require("../middleware/ValidacaoCampos");
const { validarMedico } = require("../middleware/ValidacaoCampos");
const {
  checkMedicoDuplicidade,
  checkUsuarioEmail,
} = require("../middleware/ValidarDuplicidade");

router.get(
  "/listar",
  verifyToken,
  checkTokenRole(["admin", "recepcao"]),
  MedicoController.listarMedicos
);
router.get(
  "/listarporid/:id",
  verifyToken,
  checkTokenRole(["admin", "medico"]),
  MedicoController.listarMedicoPorId
);

router.post(
  "/cadastrar",
  verifyToken,
  checkTokenRole(["admin"]),
  validarUsuario,
  validarMedico,
  checkMedicoDuplicidade,
  checkUsuarioEmail,
  MedicoController.cadastrar
);

router.post("/login", MedicoController.login);

router.patch(
  ["/editar", "/editar/:id"],
  verifyToken,
  checkTokenRole(["medico", "admin"]),
  MedicoController.editarMedico
);

router.delete(
  "/deletar/:id",
  verifyToken,
  checkTokenRole(["admin"]),
  MedicoController.deletarMedico
);

module.exports = router;
