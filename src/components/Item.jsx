export default function Item({title,isCompleted,completeToDo,deleteToDo}) {
  return (
    <li>
        <label>
            <input type="checkbox" checked={isCompleted} onChange={completeToDo}/>
            {title}
        </label>
        <button onClick={deleteToDo}>delete</button>
    </li>
  )
}
