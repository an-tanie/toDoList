
import { useState } from 'react'
import './App.css'
import Form from './components/Form'
import Item from './components/Item'
import Footer from './components/Footer'

function App() {
  const [todos, setTodos] = useState([
    {
      id: Math.random(),
      title:"Tandz",
      completed:false
    },
    {
      id: Math.random(),
      title:"Xndzor",
      completed:false
    },
    {
      id: Math.random(),
      title:"Mandarin",
      completed:false
    }
  ])

  return (
    <>
    <Form 
      onAdd={(newToDo)=>{
        setTodos([
          ...todos,
          {
            id: Math.random(),
            title: newToDo,
            completed: false
          }
        ])
      }}
    />
    <ul>
      {
        todos.map((e)=><Item 
          key={e.id}
          title={e.title}
          isCompleted={e.completed}
          completeToDo={()=>{
            setTodos(
              todos.map((t)=>{
                if(t.id===e.id){
                  return {...t, completed: !t.completed}
                }
                return t
              })
            )
          }}
          deleteToDo={()=>setTodos(todos.filter((t)=>t.id!==e.id))}
        />)
      }
    </ul>
    <Footer 
      total={todos.length}
      completeds={todos.filter(e=>e.completed).length} 
      clear={()=>{
        setTodos(todos.filter((t)=>!t.completed))
      }}
    />
    </>
  )
}

export default App
