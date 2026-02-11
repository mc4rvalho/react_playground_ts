import { useState } from "react";
import { Home } from "../home/Home";

export function Login() {
  const [isLogged, setIsLogged] = useState(false);

  return (
    <>
      {isLogged ? (
        <Home 
        titulo="Componente Home" 
        texto="Bem-vindo de Volta!" />
      ) : (
        <div>
          <h2>Componente Login</h2>
          <button onClick={() => setIsLogged(true)}>Entrar</button>
        </div>
      )}
    </>
  );
}
