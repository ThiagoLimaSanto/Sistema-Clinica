import { NavLink } from "react-router-dom";
import { FaHome, FaCalendarAlt, FaUsers } from "react-icons/fa";
import "./Sidebar.css";
import { MdLogout } from "react-icons/md";

function Sidebar({ user, logout }) {
  return (
    <aside className="sidebar">
      <nav className="sidebar-menu">
        {user.role === "medico" && (
          <>
            <NavLink to={`/dashboard/${user.role}`} className="menu-item">
              <FaHome /> <span>Início</span>
            </NavLink>
            <NavLink to="/consultas" className="menu-item">
              <FaCalendarAlt /> <span>Consulta</span>
            </NavLink>
            <NavLink to="/consultas/agendadas" className="menu-item">
              <FaCalendarAlt /> <span>Agenda</span>
            </NavLink>
            <NavLink to="/pacientes" className="menu-item">
              <FaUsers /> <span>Pacientes</span>
            </NavLink>
          </>
        )}

        {user.role === "recepcao" && (
          <>
            <NavLink to={`/dashboard/${user.role}`} className="menu-item">
              <FaHome /> <span>Início</span>
            </NavLink>
            <NavLink to={`/consultas/agendadas`} className="menu-item">
              <FaCalendarAlt /> <span>Agendamentos</span>
            </NavLink>
            <NavLink to={`/consultas`} className="menu-item">
              <FaCalendarAlt /> <span>Consultas</span>
            </NavLink>
            <NavLink to={`/pacientes`} className="menu-item">
              <FaCalendarAlt /> <span>Pacientes</span>
            </NavLink>
          </>
        )}

        {user.role === "triagem" && (
          <>
            <NavLink to={`/consultas`} className="menu-item">
              <FaCalendarAlt /> <span>Consultas</span>
            </NavLink>
          </>
        )}

        {user.role === "admin" && (
          <>
            <NavLink to={`/dashboard/${user.role}`} className="menu-item">
              <FaHome /> <span>Início</span>
            </NavLink>
            <NavLink to="/medicos" className="menu-item">
              <FaUsers /> <span>Médicos</span>
            </NavLink>
            <NavLink to="/atendentes" className="menu-item">
              <FaUsers /> <span>Atendentes</span>
            </NavLink>
            <NavLink to="/pacientes" className="menu-item">
              <FaUsers /> <span>Pacientes</span>
            </NavLink>
          </>
        )}

        {user.role !== "admin" && (
          <NavLink
            to={`/dashboard/${user.role}/configuracoes`}
            className="menu-item"
            state={{ role: user.role }}
          >
            <FaUsers /> <span>Perfil</span>
          </NavLink>
        )}
      </nav>
      <button className="logout-btn" onClick={logout}>
        <MdLogout /> <span>Sair</span>
      </button>
    </aside>
  );
}

export default Sidebar;
