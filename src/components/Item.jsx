export default function Item({title,isCompleted,completeToDo,deleteToDo}) {
  return (
    <li className=" flex justify-between">
        <label className=" flex gap-2 items-center text-xl">
            <input type="checkbox" checked={isCompleted} onChange={completeToDo}/>
            {title}
        </label>
        <button className=" bg-white text-blue-950 px-4 py-0.5 rounded transition duration-500 hover:bg-blue-100" onClick={deleteToDo}>delete</button>
    </li>
  )
}
