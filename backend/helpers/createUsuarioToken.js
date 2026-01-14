const jwt = require("jsonwebtoken");

const createUsuarioToken = async (usuario, req, res) => {
  const token = jwt.sign(
    {
      _id: usuario._id,
      nome: usuario.nome,
      role: usuario.role,
    },
    "secret",
    { expiresIn: "12h" }
  );
  const tempoVida = 12 * 60 * 60 * 1000;
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: tempoVida, 
  });
  res.status(200).json({
    message: "Você está autenticado!",
    usuario,
  });
};

module.exports = createUsuarioToken;
