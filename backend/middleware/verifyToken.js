const jwt = require("jsonwebtoken");
const getToken = require("../helpers/getToken");

const checkToken = (req, res, next) => {
  const token = getToken(req);

  if (!token) {
    return res.status(401).json({
      message: "Acesso negado!",
    });
  }

  try {
    const verified = jwt.verify(token, "secret");

    req.usuario = verified;

    next();
  } catch (error) {
    return res.status(400).json({
      message: "Token inválido ou expirado!",
    });
  }
};

module.exports = checkToken;
