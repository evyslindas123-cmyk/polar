import { useState } from "react";
export default function LoginModal({ onLogin }) {
  const [senha, setSenha] = useState("");
  return (
    <div className="login-modal" style={{ maxWidth:440, margin:"70px auto", background:"rgba(34,40,89,0.9)", borderRadius:18, padding:"36px 28px", boxShadow:"0 1px 11px #6132f5" }}>
      <h2>Entrar no painel administrativo</h2>
      <input
        className="input"
        type="password"
        value={senha}
        onChange={e => setSenha(e.target.value)}
        placeholder="Senha"
        style={{padding:"10px", borderRadius:5, marginTop:20, width:"100%", fontSize:"1rem"}}
      />
      <button style={{background:"#6132f5", border:"none", color:"#fff", fontWeight:600, padding:"12px 28px", borderRadius:6, marginTop:16, cursor:"pointer"}} onClick={() => onLogin(senha)}>
        Entrar
      </button>
    </div>
  );
}