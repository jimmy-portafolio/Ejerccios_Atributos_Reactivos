import { useState } from "react"


function SelectorColor() {
    const [colorValor, setColor] = useState('')

    const HuboCambio = (e)=>{
        setColor(e.target.value)
    }

    return (
        <div>
            <label htmlFor="">Elija un Color: </label>
            <select value={colorValor} onChange={HuboCambio}>
                <option value="">Seleccionar</option>
                <option value="red">rojo</option>
                <option value="blue">azul</option>
                <option value="green">verde</option>
            </select>
            <h1 style={{color:colorValor }}>texto colorido</h1>
        </div>
    )
}

export default SelectorColor