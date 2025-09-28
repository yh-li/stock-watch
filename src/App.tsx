import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HelloStock from './components/HelloStock'

function App() {

  return (
    <div style = {{maxWidth: 720, margin: "24px auto", fontFamily: "system-ui, Arial"}}>
      <h1>Stock Watch</h1>
      <HelloStock name ="Yihan" />
    </div>
  )
}

export default App
