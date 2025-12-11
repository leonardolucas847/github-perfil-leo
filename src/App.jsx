import { useEffect, useState } from "react";
import Perfil from "./components/perfil";
import Formulario from "./components/fomulario";
import ReposList from "./components/repoList";
import './global.css'
function App() {

  const [formularioVisivel, setFormularioVisivel] = useState(true);
  const [nomeDoUsuario, setNomeDoUsuario] = useState('');
return (
  <div> 
    <input type="text" onBlur={(e) => setNomeDoUsuario(e.target.value) }/>
  <div>
    {nomeDoUsuario.length > 4 && (<>
      <Perfil nomeDoUsuario={nomeDoUsuario}/>
      <ReposList nomeDoUsuario={nomeDoUsuario}/>
      </>
    )}
  </div>
</div>
)
}

export default App
