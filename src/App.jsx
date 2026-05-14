import { useReducer, useState } from 'react'
import './App.css'
import Form from './components/Form'
import Item from './components/Item'
import Footer from './components/Footer'

const initialTodos = [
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
  ]


function reducer(state, action){
  if(action.type === "ADD"){
    return [
            ...state,
            {
              id: Math.random(),
              title: action.text,
              completed: false
            }
            ]
  }else if(action.type === "DELETE"){
    return state.filter((t)=>t.id!==action.id)
  }else if(action.type === "UPDATE"){
    return state.map((t)=>{
                if(t.id===action.id){
                  return {...t, completed: !t.completed}
                }
                return t
              })
  }else if(action.type === "CLEAR"){
    return state.filter((t)=>!t.completed)
  }else{
    return state
  }
}

function App() {
  const [todos, dispatch] = useReducer(reducer,initialTodos)

  return (
    <>
    <section className='flex justify-center p-8'>
    <div className='bg-[#bcddeb] p-10 px-16 flex flex-col w-120 gap-10 rounded-2xl text-white'>
    <Form 
      onAdd={(newToDo)=>{
        dispatch({type: "ADD", text: newToDo})
      }}
    />
    <ul className=' flex flex-col gap-2'>
      {
        todos.map((e)=><Item 
          key={e.id}
          title={e.title}
          isCompleted={e.completed}
          completeToDo={()=>{
            dispatch({type: "UPDATE", id: e.id})
          }}
          deleteToDo={()=>dispatch({type: "DELETE", id: e.id})}
        />)
      }
    </ul>
    <Footer 
      total={todos.length}
      completeds={todos.filter(e=>e.completed).length} 
      clear={()=>{
        dispatch({type: "CLEAR"})
      }}
    />
    </div>
    </section>
    </>
  )
}

export default App
