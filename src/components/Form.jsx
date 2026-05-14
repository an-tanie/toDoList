import { useState } from "react"

export default function Form({onAdd}) {
const [InpValue, setInpValue] = useState("")
function handleAdd(event){
    event.preventDefault()
    if(InpValue.trim()){
        onAdd(InpValue)
    }
    setInpValue("")
}
  return (
    <form onSubmit={handleAdd}>
        <input type="text" value={InpValue} onChange={(e)=>setInpValue(e.target.value)}/>
        <button>add</button>
    </form>
  )
}
