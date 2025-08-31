import { useState } from "react"


function ValidacionInput() {
    const [error,setError] = useState('')

    const  HuboCambio = (e)=>{
        setError(e.target.value)
    }
    return (
        <div>
            <input type="text"  onChange={HuboCambio}/>
            <p  style={{ color: 'red' }}>{error.trim() ==='' ? "!!! Ingrese su nombre..." : ''}</p>
        </div>
    )
}

export default ValidacionInput