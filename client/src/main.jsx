import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'  //from this react-router-dom,we can get the BrowserRouter
import {AppContextProvider} from './context/AppContext.jsx'

createRoot(document.getElementById('root')).render(//& provide this BrowserRouter here (in the render method so that we can use the routing in entire project)
  <BrowserRouter>
    <AppContextProvider>
      <App />            {/*& within this AppContextProvider mount this App (now the application have the support of context) */}
    </AppContextProvider> {/*so we can access the context data in any part of this App */}
  </BrowserRouter>,
)//here we will add the BrowserRouter

//now we will wrap our application using this AppContextProvider

//now in the entire application(App) we can use the routing [in App.jsx, we will create the routes for different pages]


//now after that we have to enable the context in entire application. Then only we can use the context data anywhere
//so let's come in the main.jsx

//in this main.jsx we have to wrap our application(App.jsx) using context provider