import React, { useState } from 'react'

function MostrarOcultarTexto() {
    const [texto,setTexto]=useState(false)

    const modificarTexto = ()=>{
        setTexto(!texto)
    }
    return (   
        <div>
            <button onClick={modificarTexto}>{texto ? 'ocultar' :'mostrar'}</button>
            <h1>{texto ? ' Bienvenido a mi Mundo' : ''}</h1>

        </div>
    )
}

export default MostrarOcultarTexto