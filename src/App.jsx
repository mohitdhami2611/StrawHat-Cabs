import './App.css'
import Navbar from './Components/Navbar/Navbar'
import ErrorBoundary from './Components/ErrorBoundary/ErrorBoundary'
import Footer from './Components/Footer/Footer'
import DriverCards from './Components/Drivercard/Drivercard'
import Dynamicpage from './Components/Dynamicpage/Dynamicpage'
import { Outlet } from 'react-router-dom'
import Cards from './Components/Cards/Cards'



function App() {
  
  return (
    <>
        <ErrorBoundary>
          <Navbar/>
          <Outlet/>
          <Cards/>
          <DriverCards/>
          <Footer/>
        </ErrorBoundary>  
    </>
  )
}

export default App
