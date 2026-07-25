import "../styles/verificar.css";
import api from "../services/api.js";
import { toast } from "react-toastify";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
function Verificar() {
  const codico = useRef();
  const navigate = useNavigate();
  async function VerificarConta(e) {
    e.preventDefault();
    const i = toast.loading("validando os dados...",{
        position:"top-center"
    })
    const token = localStorage.getItem("AuthToken");
    if (!token) {
      navigate("/");
      toast.dismiss(i)
      return;
    }
    if(codico.current.value===""){
        toast.dismiss(i)
        toast.warning("digite o codico",{
            position:"top-center"
        })
        return
    }
    try {
      const response = await api.post(
        `${import.meta.env.VITE_MinhaApi_perfect}/verificar/conta`,
        {
          codico: codico.current.value,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      toast.success(response.data.mensagem, {
        position: "top-center",
      });
      codico.current.value=""
      toast.dismiss(i);
    } catch (erro) {
      toast.dismiss(i)
      toast.error(erro.response.data.mensagem, {
        position: "top-center",
      });
    }
    
    toast.dismiss(i)
  }
  return (
    <div className="verificar">
      <form action="" onSubmit={VerificarConta}>
        <h3>verifique sua conta</h3>
        <input
          type="tel"
          ref={codico}
          placeholder="digite o codico de verificação"
        />
         <p>
          digite o codico de verificação enviado pra o seu numero de telefone ou
          email se fizeste login com google
        </p>
        <button>verificar</button>
      </form>
    </div>
  );
}

export default Verificar;
