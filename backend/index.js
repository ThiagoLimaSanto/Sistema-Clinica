const cookieParser = require("cookie-parser");
const express = require("express");
const cors = require("cors");
const http = require("http");
const conn = require("./db/conn");

const UsuarioRoutes = require("./routes/UsuarioRoutes");
const MedicoRoutes = require("./routes/MedicoRoutes");
const AtendenteRoutes = require("./routes/AtendenteRoutes");
const ConsultaRoutes = require("./routes/ConsultaRoutes");
const PacienteRoutes = require("./routes/PacienteRoutes");
const RelatorioRoutes = require("./routes/RelatorioRoutes");
const ProntuarioRoutes = require("./routes/ProntuarioRoutes");

const port = 3000;
const app = express();
const server = http.createServer(app);

require("./helpers/Socket").init(server);

app.use(cookieParser());

app.use(express.json());

app.use(
  cors({
    credentials: true,
    origin: "http://localhost:5173",
  })
);

app.use("/usuario", UsuarioRoutes);
app.use("/medico", MedicoRoutes);
app.use("/atendente", AtendenteRoutes);
app.use("/paciente", PacienteRoutes);
app.use("/consulta", ConsultaRoutes);
app.use("/relatorio", RelatorioRoutes);
app.use("/prontuario", ProntuarioRoutes);

server.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
