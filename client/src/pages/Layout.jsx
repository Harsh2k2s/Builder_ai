import React from 'react'  
import { Navigate, Outlet } from 'react-router-dom'
import Loading from '../components/Loading'
import { useAppContext } from '../context/AppContext';

 /*this Outlet is used to render the child routes of this Layout component. so whenever we will change the route it will display different pages*/
    
//now in this layout we will add the functionality so that it will display different layout for different user states[for e.g. user logged in hai ya nahi,matlab ki user ki state ya fir loading state hai]
export function AuthLayout(){ //& in this AuthLayout we need the data from the context.so just 
  const {user, loadingUser}=useAppContext()

  if(loadingUser) return <Loading/>
  if(!user) return <Navigate to="/login" replace/>

  return <Outlet/>
}//this Layout will be displayed when the user is authenticated(& still if the user does not exist then it will redirect them to the login page)

//first it is displaying layout & after that it is also displaying the AuthPage component [bcoz we have mounted the AuthPage component in the App.jsx file, so whenever we will change the route it will display different pages]

//after that we will mount these pages on different routes.so whenever we will change the route it will display different pages
//for that let's open App.jsx

export function GuestLayout(){ //& in this AuthLayout we need the data from the context.so just 
  const {user, loadingUser}=useAppContext()//again we will get the user & loadingUser(state) from context 
  //& we will add if statement, if loadingUser is true then it will display the Loading component
  if(loadingUser) return <Loading/>
  if(user) return <Navigate to="/" replace/> 
  //& if the user is true it means when the user is logged in, then we will add the return & after that we will add navigate to Homepage
  return <Outlet/>
}//this GuestLayout will be open the login or registration page using this Layout.but if the user is
//already logged in then it will redirect them on "/" or (HomePage)


//so in this we have created the AuthLayout & GuestLayout
