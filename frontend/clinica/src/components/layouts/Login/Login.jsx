import Input from "../../form/Input"
import "./Login.css"
import Logo from "../../../assets/img/Logo1.png"
import { useContext, useState } from "react";
import { Context } from "../../../context/UserContext";

function Login() {
    const [user, setUser] = useState({})
    const { login } = useContext(Context)

    function handleChange(e) {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()
        login(user)
    }

    return (
        <section className="main-container">
            <div className="login-container">
                <div className="titulo">
                    <div className="logo">
                        <img src={Logo} alt="" />
                    </div>
                    <div className="nome-da-clinica">
                        <h1>Clínica</h1>
                        <h1>Saúde <span>Integral</span></h1>
                    </div>
                </div>

                <div className="search">
                    <form onSubmit={handleSubmit}>
                        <Input
                            className="form-control"
                            type="email"
                            name="email"
                            placeHolder="Digite o seu e-mail"
                            handleOnChange={handleChange}
                        />
                        <Input
                            className="form-control"
                            type="password"
                            name="senha"
                            placeHolder="Digite a sua senha"
                            handleOnChange={handleChange}
                        />
                        <input type="submit" value="Entrar" />
                    </form>
                </div>
            </div>
        </section >
    )
}

export default Login;