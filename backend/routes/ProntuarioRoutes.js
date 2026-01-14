const router = require("express").Router();
const ProntuarioController = require("../controllers/ProntuarioController");

const verifyToken = require("../middleware/verifyToken");
const { checkTokenRole } = require("../middleware/verifyTokenRole");

router.get(
  "/listar/:id",
  verifyToken,
  checkTokenRole(["medico"]),
  ProntuarioController.listarProntuarios
);
router.post(
  "/gerar",
  verifyToken,
  checkTokenRole(["medico"]),
  ProntuarioController.gerarProntuario
);

module.exports = router;