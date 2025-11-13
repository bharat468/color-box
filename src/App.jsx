import React, { useState } from 'react'
import { TiDelete } from "react-icons/ti";


import "./App.css"

export default function App() {

  const [input, setInput] = useState()
  const [store, setStore] = useState([])
  const [colors, setColors] = useState([])

  console.log(input)

  function handleSubmit() {
    if (!input.trim()) return
    setStore([...store, { id: Date.now(), text: input, color: colors }])
    setInput("")
  }

  function handleRemove(id) {
    setStore(store.filter((obj) => {
      return obj.id !== id
    }))
  }


  return (
    <div className='head'>
      <div className='main'>
        <div>
          <textarea name="" id="" placeholder='// Write a note here' onChange={(e) => setInput(e.target.value)} value={input}>

          </textarea>
          <input type="color" onChange={(e) => setColors(e.target.value)} />
        </div>
        <button onClick={handleSubmit}>Add note</button>
      </div>

      <div className='addbox'>
        {store.map((obj) => (
          <div key={obj.id} style={{ backgroundColor: obj.color }} className='newcratebox'>
            {obj.text}
            <TiDelete onClick={() => handleRemove(obj.id)} />

          </div>
        ))}
      </div>

    </div >
  )
}
