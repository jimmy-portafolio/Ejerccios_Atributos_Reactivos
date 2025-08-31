import { useState } from 'react'

function SaludarUsuario() {
    const [nombre, setNombre] = useState("");

    const existeCambio=(e)=>{
        setNombre(e.target.value)
    }
    return (
        <div>
            <input type="text" value={nombre} placeholder='Ingrese su nombre' onChange={existeCambio}/>
            <h1>Hola {nombre}</h1>
        </div>
    )
}

export default SaludarUsuario