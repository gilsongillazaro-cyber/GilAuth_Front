import "../styles/cadastro.css";
import { GoogleLogin } from "@react-oauth/google";
import { Link, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import api from "../services/api.js";
import { toast } from "react-toastify";
import { jwtDecode } from "jwt-decode";
function Cadastro() {
  const texto = useRef();
  const p = useRef();
  const nome = useRef();
  const email = useRef();
  const telefone = useRef();
  const navigate = useNavigate();
  const senha = useRef();
  const [foto, setFoto] = useState();
  async function Cadastrar(e) {
    e.preventDefault();
    texto.current.style.display = "none";
    p.current.style.display = "block";
    try {
      const formData = new FormData();
      formData.append("nome", nome.current.value);
      formData.append("email", email.current.value);
      formData.append("telefone", telefone.current.value);
      formData.append("senha", senha.current.value);
      formData.append("foto", foto);
      const response = await api.post(
        `${import.meta.env.VITE_MinhaApi_perfect}/cadastro/normal`,
        formData,
      );
      toast.success(response.data.mensagem, {
        position: "top-center",
      });
      texto.current.style.display = "block";
      p.current.style.display = "none";
       localStorage.setItem("AuthToken",response.data.token)
      nome.current.value = "";
      email.current.value = "";
      senha.current.value = "";
      telefone.current.value = "";
      setFoto("");
      navigate("/auth/verificar");
    } catch (erro) {
      toast.error(erro.response.data.mensagem, {
        position: "top-center",
      });
      texto.current.style.display = "block";
      p.current.style.display = "none";
    }
  }
  async function sucesso(resposta) {
    texto.current.style.display = "none";
    p.current.style.display = "block";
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
      p.current.style.display = "none";
      toast.dismiss(p);
    } catch (erro) {
      toast.dismiss(p);
      texto.current.style.display = "block";
      p.current.style.display = "none";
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

  return (
    <div className="cadastro">
      <form onSubmit={Cadastrar}>
        <h3>cadastra-te</h3>
        <input type="text" ref={nome} placeholder="Digite seu nome" />
        <input type="email" ref={email} placeholder="Digite seu email" />
        <input
          type="tel"
          ref={telefone}
          placeholder="Digite seu numero de telefone"
        />
        <input
          type="file"
          accept={"image/*"}
          onChange={(e) => setFoto(e.target.files[0])}
        />
        <input type="password" ref={senha} placeholder="crie sua senha" />
        <button>
          <p ref={texto}>cadastrar</p>
          <h1 className="logar" ref={p}>
            <i class="bi bi-arrow-repeat"></i>
          </h1>
        </button>
        <GoogleLogin onSuccess={sucesso} onError={erro} />
        <p>
          já tem conta? <Link to={"/"}>faça login</Link>{" "}
        </p>
      </form>
    </div>
  );
}

export default Cadastro;
