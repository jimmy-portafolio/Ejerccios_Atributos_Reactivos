import React, { useState } from 'react'

function Contador() {
    const [contador,setContador] = useState(0)

    const incremento = ()=>{
        setContador(contador + 1)
    }
    const decremento =() =>{
        setContador(contador - 1)
    }
    const reseteo=()=>{
        setContador(0)
    }
  return (
    <div>
        <h2>contador : {contador}</h2>
        <button onClick={incremento}>incremento</button>
        <button onClick={decremento}>decremento</button>
        <button onClick={reseteo}>reseteo</button>
    </div>
    
  )
}

export default Contador