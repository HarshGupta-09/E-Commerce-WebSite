

import Navbar from './components/Navbar'

import './App.css'
import { Outlet } from 'react-router-dom'
import Products from './components/Products'
function App() {
  

  return (
    <>
  <Navbar/>

  <Outlet></Outlet>

 

    </>
  )
}

export default App
