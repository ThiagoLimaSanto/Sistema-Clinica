let io;

function init(server) {
  io = require("socket.io")(server, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    console.log("Cliente conectado ao Socket.IO");
  });
}

function novaConsultaCriada(consulta) {
  io.emit("consulta-atualizada", consulta);
}

module.exports = { init, novaConsultaCriada };