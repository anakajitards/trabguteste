import { useState } from "react";
import "./App.css";

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "container dark" : "container"}>
      <div className="left">
        <div className="overlay">
          <h1>BETMAX</h1>
          <p>Aposte com inteligência 🚀</p>
        </div>
      </div>

      <div className="right">
        <div className="form">
          <div className="top">
            <h2>Entrar</h2>

            {/* Toggle */}
            <label className="switch">
              <input
                type="checkbox"
                checked={dark}
                onChange={() => setDark(!dark)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <input type="text" placeholder="Usuário" />
          <input type="password" placeholder="Senha" />

          <button>ENTRAR</button>

          <span className="forgot">Esqueci minha senha</span>
        </div>
      </div>
    </div>
  );
}