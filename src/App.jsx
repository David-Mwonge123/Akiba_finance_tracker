import {Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'

const Placeholder = ({title}) =>(
  <div className='p-6 lg:p-8'>
    <h1 className='text-2xl font-bold'>{title}</h1>
    <p className='text-gray-500 mt-2'></p>
  </div>
)