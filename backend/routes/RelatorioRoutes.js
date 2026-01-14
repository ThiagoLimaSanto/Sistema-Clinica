const router = require("express").Router();
const RelatorioController = require("../controllers/RelatoriosController");

const verifyToken = require("../middleware/verifyToken");
const { checkTokenRole } = require("../middleware/verifyTokenRole");

router.get(
  "/consultas/pdf",
  verifyToken,
  checkTokenRole(["admin"]),
  RelatorioController.gerarRelatorioConsultas
);

module.exports = router;
