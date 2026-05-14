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
    <form onSubmit={handleAdd} className="flex justify-between gap-6">
        <input className="bg-white text-blue-950 rounded w-full px-3 py-1" type="text" placeholder="type..." value={InpValue} onChange={(e)=>setInpValue(e.target.value)}/>
        <button className=" bg-blue-900 text-white px-3 rounded transition duration-500 hover:bg-[#355f9f]">add</button>
    </form>
  )
}
