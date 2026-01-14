const router = require("express").Router();
const AtendenteController = require("../controllers/AtendenteController");

const verifyToken = require("../middleware/verifyToken");
const { checkTokenRole } = require("../middleware/verifyTokenRole");

const { validarUsuario } = require("../middleware/ValidacaoCampos");
const { validarAtendente } = require("../middleware/ValidacaoCampos");
const {
  checkAtendenteDuplicidade,
  checkUsuarioEmail,
} = require("../middleware/ValidarDuplicidade");

router.get(
  "/listar",
  verifyToken,
  checkTokenRole(["admin"]),
  AtendenteController.listarAtendentes
);

router.get(
  "/listarporid/:id",
  verifyToken,
  checkTokenRole(["admin", "recepcao", "triagem"]),
  AtendenteController.listarAtendentesPorId
);
router.post(
  "/cadastrar",
  verifyToken,
  checkTokenRole(["admin"]),
  validarUsuario,
  validarAtendente,
  checkAtendenteDuplicidade,
  checkUsuarioEmail,
  AtendenteController.cadastrar
);
router.post("/login", AtendenteController.login);
router.patch(
  ["/editar/", "/editar/:id"],
  verifyToken,
  checkTokenRole(["admin", "recepcao", "triagem"]),
  AtendenteController.editarAtendente
);
router.delete(
  "/deletar/:id",
  verifyToken,
  checkTokenRole(["admin"]),
  AtendenteController.deletarAtendente
);

module.exports = router;
