import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Admin from "./components/layouts/dashboards/admistrador/Admin.jsx";
import AdminDashboard from "./components/layouts/dashboards/admistrador/AdminDashboard.jsx";
import ListarAtendentes from "./components/layouts/dashboards/admistrador/ListarAtendentes.jsx";
import CadastrarMedico from "./components/form/CadastrarMedico.jsx";
import ListarMedicos from "./components/layouts/dashboards/admistrador/ListarMedicos.jsx";
import Pacientes from "./components/layouts/dashboards/Pacientes.jsx";
import Login from "./components/layouts/Login/Login.jsx";
import MainLayout from "./components/layouts/MainLayout.jsx";
import "./index.css";
import CadastrarAtendente from "./components/form/CadastrarAtendente.jsx";
import ListarPacientes from "./components/layouts/dashboards/ListarPacientes.jsx";
import Atendente from "./components/layouts/dashboards/Atendente.jsx";
import AtendenteDashboard from "./components/layouts/dashboards/atendente/AtendenteDashboard.jsx";
import CadastrarPaciente from "./components/form/CadastrarPaciente.jsx";
import Consultas from "./components/layouts/dashboards/Consultas.jsx";
import ListarConsultaHoje from "./components/layouts/dashboards/ListarConsultasHoje.jsx";
import GerarConsulta from "./components/form/GerarConsulta.jsx";
import ListarConsultaAgendadas from "./components/layouts/dashboards/ListarConsultasAgendadas.jsx";
import Medico from "./components/layouts/dashboards/Medico.jsx";
import MedicoDashboard from "./components/layouts/dashboards/medico/MedicoDashboard.jsx";
import Editar from "./components/form/Editar.jsx";
import Prontuario from "./components/layouts/dashboards/medico/Prontuarios.jsx";
import Atendimento from "./components/form/Atendimento.jsx";
import Triagem from "./components/form/Triagem.jsx";
import PrivateRoutes from "./utils/PrivateRoutes.jsx";

const client = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        element: <PrivateRoutes />,
        children: [
          {
            path: "/dashboard/admin",
            element: (
              <MainLayout>
                <Admin />
              </MainLayout>
            ),
            children: [
              {
                index: true,
                element: <AdminDashboard />,
              },
            ],
          },
          {
            path: "/dashboard/medico",
            element: (
              <MainLayout>
                <Medico />
              </MainLayout>
            ),
            children: [
              {
                index: true,
                element: <MedicoDashboard />,
              },
              {
                path: "configuracoes",
                element: <Editar />,
              },
            ],
          },
          {
            path: "/medicos",
            element: (
              <MainLayout>
                <Medico />
              </MainLayout>
            ),
            children: [
              {
                index: true,
                element: <ListarMedicos />,
              },
              {
                path: "cadastrar",
                element: <CadastrarMedico />,
              },
              {
                path: "editar/:id",
                element: <Editar />,
              },
              {
                path: "prontuarios/:id",
                element: <Prontuario />,
              },
              {
                path: "agendadas",
                element: <ListarConsultaAgendadas />,
              },
            ],
          },

          {
            path: "/dashboard/:atendente",
            element: (
              <MainLayout>
                <Atendente />
              </MainLayout>
            ),
            children: [
              {
                index: true,
                element: <AtendenteDashboard />,
              },
              {
                path: "configuracoes",
                element: <Editar />,
              },
            ],
          },
          {
            path: "/:atendentes",
            element: (
              <MainLayout>
                <Atendente />
              </MainLayout>
            ),
            children: [
              {
                index: true,
                element: <ListarAtendentes />,
              },
              {
                path: "cadastrar",
                element: <CadastrarAtendente />,
              },
              {
                path: "editar/:id",
                element: <Editar />,
              },
            ],
          },
          {
            path: "/consultas",
            element: (
              <MainLayout>
                <Consultas />
              </MainLayout>
            ),
            children: [
              {
                index: true,
                element: <ListarConsultaHoje />,
              },
              {
                path: "cadastrar",
                element: <GerarConsulta />,
              },
              {
                path: "agendadas",
                element: <ListarConsultaAgendadas />,
              },
              {
                path: "agendar",
                element: <GerarConsulta />,
              },
              {
                path: "triagem/:id",
                element: <Triagem />,
              },
              {
                path: "atendimento/:id",
                element: <Atendimento />,
              },
            ],
          },
          {
            path: "/pacientes",
            element: (
              <MainLayout>
                <Pacientes />
              </MainLayout>
            ),
            children: [
              {
                index: true,
                element: <ListarPacientes />,
              },
              {
                path: "cadastrar",
                element: <CadastrarPaciente />,
              },
              {
                path: "editar/:id",
                element: <Editar />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
);
