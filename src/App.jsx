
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
    <section className='flex justify-center p-8'>
    <div className='bg-[#bcddeb] p-10 px-16 flex flex-col w-120 gap-10 rounded-2xl text-white'>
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
    <ul className=' flex flex-col gap-2'>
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
    </div>
    </section>
    </>
  )
}

export default App
