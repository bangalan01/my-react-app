import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import data from './data.jsx'
import TravelList from './Components/TravelList.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="container">
      <h1 className='text-center'> 
        Mini Travel App</h1>
      <TravelList dt={data} ></TravelList>
     </div>
    </>
  )
}

export default App
