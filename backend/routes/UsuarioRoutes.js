const router = require("express").Router();
const UsuarioController = require("../controllers/UsuarioController");

const { checkUsuarioEmail } = require("../middleware/ValidarDuplicidade");
const { checkTokenRole } = require("../middleware/verifyTokenRole");
const verifyToken = require("../middleware/verifyToken");

router.get("/checkuser", verifyToken, UsuarioController.checkUser);
router.get("/me", verifyToken, UsuarioController.me);
router.get("/logout", UsuarioController.logout);
router.post(
  "/register",
  checkUsuarioEmail,
  verifyToken,
  checkTokenRole(["admin"]),
  UsuarioController.register
);
router.post("/login", UsuarioController.login);

module.exports = router;
