import "../styles/login.css";
import { GoogleLogin } from "@react-oauth/google";
import { toast } from "react-toastify";
import { jwtDecode } from "jwt-decode";
import { useRef } from "react";
import api from "../services/api.js";
import { useNavigate,Link } from "react-router-dom";

function Login() {
  const email = useRef();
  const senha = useRef();
  const texto = useRef();
  const logar = useRef();
  const navigate = useNavigate();
  
  async function sucesso(resposta) {
    texto.current.style.display = "none";
    logar.current.style.display = "block";
    const p = toast.loading("fazendo login com a sua conta do google", {
      position: "top-center",
    });
    try {
      const user = jwtDecode(resposta.credential);
      const response = await api.post(
        `${import.meta.env.VITE_MinhaApi_perfect}/login/google`,
        {
          nome: user.name,
          email: user.email,
          googleId: user.sub,
          foto: user.picture,
        },
      );
      toast.success(response.data.mensagem, {
        position: "top-center",
      });
      localStorage.setItem("AuthToken",response.data.token)
      navigate("/auth/verificar");
      texto.current.style.display = "block";
      logar.current.style.display = "none";
      toast.dismiss(p);
    } catch (erro) {
      toast.dismiss(p);
      texto.current.style.display = "block";
      logar.current.style.display = "none";
      toast.error(erro.response.data.mensagem, {
        position: "top-center",
      });
    }
  }

  function erro() {
    toast.error("erro ao fazer login com google", {
      position: "top-center",
    });
  }

  async function FazerLogin(e) {
    e.preventDefault()
     texto.current.style.display = "none";
    logar.current.style.display = "block";
    const p = toast.loading("fazendo login...", {
      position: "top-center",
    });
    try{
      const response= await api.post(`${import.meta.env.VITE_MinhaApi_perfect}/login/normal`,{
        email:email.current.value,
        senha:senha.current.value
      })
      toast.success(response.data.mensagem, {
        position: "top-center",
      });
      localStorage.setItem("AuthToken",response.data.token)
      navigate("/auth/verificar");
      texto.current.style.display = "block";
      logar.current.style.display = "none";
      toast.dismiss(p);
    }catch(erro){
        toast.dismiss(p);
      texto.current.style.display = "block";
      logar.current.style.display = "none";
      toast.error(erro.response.data.mensagem, {
        position: "top-center",
      });
    }
  }
  return (
    <div className="login">
      <form action="" onSubmit={FazerLogin}>
        <h3>logar</h3>
        <input type="email" ref={email} placeholder="seu email" />
        <input type="password" ref={senha} placeholder="sua senha" />

        <button>
          <p ref={texto}>logar</p>
          <h1 className="logar" ref={logar}>
            <i class="bi bi-arrow-repeat"></i>
          </h1>
        </button>
        <GoogleLogin onSuccess={sucesso} onError={erro} />
         <p>não tem conta? <Link to={"/cadastro"}>cadastra-te</Link> </p>
      </form>
    </div>
  );
}

export default Login;
