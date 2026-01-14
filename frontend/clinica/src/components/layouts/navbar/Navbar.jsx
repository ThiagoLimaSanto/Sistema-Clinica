import "./Navbar.css";
import Logo from "../../../assets/img/Logo2.png";
import { useContext } from "react";
import { Context } from "../../../context/UserContext";
import { MdLogout } from "react-icons/md";

function Navbar() {
  const { logout, user } = useContext(Context);

  function handleClick() {
    logout();
  }
  return (
    <nav className="navbar-container">
      <div className="navbar">
        <div className="navbar-logo">
          <img src={Logo} alt="" />
        </div>
        <div className="clinica">
          <h1>Clínica</h1>
          <h1>
            Saúde <span>Integral</span>
          </h1>
        </div>
      </div>
      <div className="perfil-container">
        <div className="foto-perfil">
          <img src="" alt="" />
        </div>
        <div className="perfil">
          <div className="nome">
            <p>Olá,</p>
            <span>{user.nome}</span>
          </div>
          <div className="logout">
            <button onClick={handleClick}>
              <MdLogout className="icon-logout" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
