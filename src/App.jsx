import Contador from './assets/components/contador'
import MostrarOcultarTexto from './assets/components/MostrarOcultarTexto'
import SaludarUsuario from './assets/components/SaludarUsuario'
import ValidacionInput from './assets/components/ValidacionInput'
import SelectorColor from './assets/components/SelectorColor'
import './App.css'

function App() {


  return (
    <div>
      <Contador></Contador>
      <hr />
      <MostrarOcultarTexto></MostrarOcultarTexto>
      <hr />
      <SaludarUsuario></SaludarUsuario>
      <hr />
      <ValidacionInput/>
      <hr />
      <SelectorColor></SelectorColor>

    </div>
  )
}

export default App
