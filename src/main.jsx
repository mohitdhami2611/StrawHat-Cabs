import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import { Auth0Provider } from '@auth0/auth0-react';
import { StrawcoinProvider } from "../src/Components/StrawCoin/StrawcoinContext.jsx";
import About from './Components/About/About.jsx';
import ErrorBoundary from './Components/ErrorBoundary/ErrorBoundary.jsx';
import Booking from './Components/Booking/Booking.jsx';
import Login from './Components/Login/Login.jsx';
import Footer from './Components/Footer/Footer.jsx';



const router = createBrowserRouter(createRoutesFromElements(
  <Route  path='/' element = {<App/>}>
    <Route path='/About' element= {<About/>}/>
    <Route path='/Booking' element= {<Booking/>}/>
    <Route path='/Login' element= {<Login/>}/>
    <Route path='/' element= {<About/>}/>
  </Route>
))

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <StrictMode>
      <StrawcoinProvider>
        <Auth0Provider
          domain="dev-87rvinbd6mjwyyp7.us.auth0.com"
          clientId="ZHBfdm7Jly6Aguxe2d5ScZoqlckE8CL9"
          authorizationParams={{
            redirect_uri: window.location.origin
          }}>
          <RouterProvider router = {router}/>
        </Auth0Provider>
      </StrawcoinProvider>
    </StrictMode>
  </ErrorBoundary>

)
