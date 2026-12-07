import React from 'react' //add simply rafce to create the react component structure
import { Navigate, Route, Routes } from 'react-router-dom'
import  { AuthLayout, GuestLayout } from './pages/Layout'
import AuthPage from './pages/AuthPage' //import the AuthPage component from pages
import HomePage from './pages/HomePage'
import BuilderPage from './pages/BuilderPage'
import PreviewPage from './pages/PreviewPage.jsx';
import { Toaster } from 'react-hot-toast'
import PublishPage from './pages/PublishPage.jsx'

const App = () => {
  return (//we will import this routes tags from react-router-dom [to create the routes for different pages]
    <>
      {/*to display the toast notification we have to open our App.jsx & in this one we have to add the toaster tag */}
       <Toaster/> {/*before this Routes we will add the toaster tag, */}
       <Routes>
        {/* Login Routes */}  {/*in this Login Routes we will create another route */}
        {/*('/login' path par =>you can see it is displaying this layout at the top left corner),bcoz first we have mounted this Layout here */}
        {/*but it should also display the AuthPage, for that we have to modify our layout component */}
        <Route element={<GuestLayout/>}>  {/*in this Route we have to add the element, & in this element we will provide our Layout from pages */}
          <Route path="/login" element={<AuthPage mode="login"/>} />  {/*& within this we will add another route [in this route we have to add the path, so the path will be '/login' ,then we will add the element,and in this element provide the AuthPage(component)] */}
          {/*and in this AuthPage, we have to add the props. so let's add the mode & in this mode provide login */}
          <Route path="/register" element={<AuthPage mode="register"/>} />  {/*and in this AuthPage, we have to add the props. so let's add the mode & in this mode provide register */}
        </Route>      {/*now in the 2nd one we will add the path register (then add element & in this one we will add the AuthPage component & mode will be register)*/}

        {/*Protected Routes */}
        <Route element={<AuthLayout/>}>  {/*in this Route we have to add the element, & in this element we will provide our Layout from pages */}
          <Route path="/" element={<HomePage/>} />  {/*& within this we will add another route [in this route we have to add the path, so the path will be '/login' ,then we will add the element,and in this element provide the AuthPage(component)] */}
          <Route path="/builder/:id" element={<BuilderPage/>} /> {/*here we have the next route, we will add the path it will be '/builder/& provide the project id using (:id)' & here we will add the BuilderPage */}
          <Route path="/preview/:id" element={<PreviewPage/>} /> {/*now in the next one we will add the previewPage() & here we will mount the reviewPage) */}
        </Route>  {/*in this protected routes we will use the AuthLayout */}

        {/* public Routes */}
        <Route path='/publish/:id' element={<PublishPage/>} />

        {/*catch all */}
        <Route path="*" element={<Navigate to="/" replace/>} />  {/*when we will open any unregistered route it will open the HomePage("/") */}
      </Routes>
    </>
   
  )
}
//so here in App.jsx, we will create the routes for different pages
export default App
//in our main file (App.jsx) we have created the routes


//here we can use the routes in App.jsx [and before using the routes,we have to enable the routing in entire project.]
//for that let's come here in the main.jsx

