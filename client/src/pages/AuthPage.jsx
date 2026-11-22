//so this Auth page will display the login or registration form
import React, { useState } from 'react'
import LoginLeft from '../components/LoginLeft';
import { Link, useNavigate } from 'react-router-dom';
import { EyeIcon, EyeOffIcon, Loader2Icon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const AuthPage = ({mode}) => { //here in this AuthPage first we will destructure{} the props, we will add the curley braces{} & here we will get the mode from the props
  const {login, register}=useAppContext()//now in this auth page let's get the login & register(function) from the context(useAppContext)
  const navigate=useNavigate()//so let's get the navigate here,[just add const navigate=useNavigate & useNavigate has been imported]

  const [error,setError]=useState("") //& initialise this error state with empty string
  const [loading,setLoading]=useState(false);//initialise this loading state will be false
  const [name,setName]=useState("")//let's add the state(name) & setter function of name state is setName & initialise it using empty string(" ")
  const [email,setEmail]=useState("")//then we will add the email state & initialise it with empty string("")
  const [password,setPassword]=useState("")//then we will add the password & initialise it with empty string(" ")
  //& after that we will add the toggle option to display or hide the password [so here we will add showPassword & setShowPassword by default it will be false]
  const [showPassword,setShowPassword]=useState(false);//so here we will add showPassword & setShowPassword by default it will be false(showPassword state will be false initially or by default)
  const isLogin= mode==="login"; //now after that here we will add the mode also,whether the mode is login or register
  //so create a variable isLogin,equal to we will this mode(props) equal to we will add this comparision login(so if the mode is equal to login then it will be true else it will be false)

  //& after that here we will create a function that is handleSubmit that will submit the form (so just add const handleSubmit)
  const handleSubmit=async(e)=>{//so just add const handleSubmit equal to async arrow function.in this function parameter we will get the event(e),after that
    e.preventDefault()//& after that let's add  e.preventDefault()
    setError("")//after that we will add setError & provide the empty string(" ")
    setLoading(true)//after that we will use setLoading & provide true
    //after that just add try & catch block
    try{//in this try block, we will check the mode
      if(mode=== "login"){//if the mode is equal to => login
        await login(email, password)//in this case simply add await & call the login function.(in this login function simply provide the email & password)
      }//after that we will add the else statement
      else{//in this else statement we will add await & call the register function
        await register(name,email,password)//in this register function,we will add the name,email and password
      }//then we will add navigate (so, let's get the navigate here from useNavigate)
      navigate("/")//& simply provide this navigate & in this one provide the path, navigate to "/" (that is HomePage)
    }
    //now after that come in catch block (here we will add error)
    catch(err){//& then we will add setError like this
      setError(err.message || (mode==="login" ? "Invalid email or password" : "Registration failed"))
    }
    finally{//then we will add the finally block (& in this finally block we will use setLoading)
      setLoading(false)//use setLoading & we will make it false
    }
  }
  return (
    <div className='min-h-screen bg-white flex text-zinc-900 font-sans'>
      {/*Left Panel - Branding */}
      {/*now after that in this left panel we have to display the Branding(for that we will create a seperate component LoginLeft.jsx in components folder)*/}
      <LoginLeft/>  {/* mount this component(LoginLeft or Left panel) in AuthPge.jsx */}

      {/* Right Panel - Form */}
      {/*in right side we have to create the form */}
      <div className='flex-1 flex items-center justify-center p-8'> {/*in this div we will use the flex-1 so it will use the entire space availiable in the row &  */}
        <div className='w-full max-w-sm'>
          <div className='mb-10'> {/*this div will contain our title(so the title will be sign in or create an account[& according to title we will update the description also])*/}
            <h1 className='text-3xl font-medium tracking-tight text-zinc-900 mb-1.5 font-sans'>
              {isLogin ? "Sign in" : "Create an account"}</h1>  {/*after that we have to add title in h2 tag (use isLogin variable, if it is true then in that case we will add the title called sign in, if it is false in that case add the title create an account) */}
            <p className='text-sm text-zinc-400'> {/*after that we have to add the description in p tag */}
              {isLogin ? "Enter your credentials to access your website builder." : "Get started by entering your registration details"} {/*now in p tag just use the same ternary operator(?) */}
            </p>{/*if isLogin is true then in this case we have to add the message like this & if it is false we will add the another message for user registration(Create an account) */}
          </div>
          {/*now after that here we have to add one message if any error occurs(for that first we have to create the state => error state) */}
          {error && <div className='mb-6 p-3 border border-red-200 bg-red-50 text-red-700 text-xs rounded'>{error}</div>}
          {/*if the error(state) is true in this case we will add the div & within this div we will simply provide this error(error state me jo error aayega) */}

          {/*just after this error we can display our form. so just add the form tag here */}  {/*connect this form with submit function */}
          <form className='space-y-6' onSubmit={handleSubmit}>   {/* after that we have to design our form(within this form again we use the turnary operator(?)) */}
            {!isLogin && (// !isLogin & in this case we will get the users name also (& if the state is login then we don't need the name input field)
              //& to store the name,email & password we have to create the state also,so first we will create those states
              <div>
                <label className='block text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-2'> {/*in this div we will add the label tag(in this label tag we will add the text called full name) */}
                  Full Name
                </label>
                <input type='text' value={name} onChange={(e)=>setName(e.target.value)} required className='w-full pl-2 
                py-2 border-b border-zinc-200 focus:outline-none focus:border-zinc-950 text-sm text-zinc-900 bg-transparent 
                placeholder-zinc-300 transition-colors' placeholder='John Doe'/> {/*after this label we have to add input field for this Full Name(label) [after this type we will add the value & value will be name state]*/}
                {/*then we have to add onChange. so on this onChange create the arrow function & get the event(e) in the parameter & 
                after that it will call the setter function setName & provide e.target.value [so when we will make the change in this input field, the data will get saved in the name state*/}
                {/*then we will add the required property. so this input field will be required  to submit the form, then we will add the className */}
                {/*let's add the placeholder, & in this placeholder let me add any dummy user's name */}
              </div>
            )}
            <div> {/*in this div we will add the text called Email Address */}
              <label className='block text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-2'> {/*in this div we will add the label tag(in this label tag we will add the text called full name) */}
                  Email Address
                </label>
                <input type='text' value={email} onChange={(e)=>setEmail(e.target.value)} required className='w-full pl-2 
                py-2 border-b border-zinc-200 focus:outline-none focus:border-zinc-950 text-sm text-zinc-900 bg-transparent 
                placeholder-zinc-300 transition-colors' placeholder='you@example.com'/> {/*after this label we have to add input field for this Full Name(label) [after this type we will add the value & value will be email state]*/}
            </div>
            <div> {/*in this div we will add the text called password (label text is password)*/}
              <label className='block text-[11px] font-semibold text-zinc-400 uppercase tracking-widest mb-2'> {/*in this div we will add the label tag(in this label tag we will add the text called full name) */}
                  Password
                </label>
                <div className='relative'> {/*wrap this input field inside a div */}
                  <input type={showPassword ? "text" : "password"} value={password} onChange={(e)=>setPassword(e.target.value)} required className='w-full pl-2 
                  py-2 border-b border-zinc-200 focus:outline-none focus:border-zinc-950 text-sm text-zinc-900 bg-transparent 
                  placeholder-zinc-300 pr-8' placeholder='......'/> {/*after this label we have to add input field for this Full Name(label) [after this type we will add the value & value will be password state]*/}
                  <button type='button' onClick={()=>setShowPassword(!showPassword)} className='absolute right-2 top-1/2 -translate-y-1/2 
                  text-zinc-300 hover:text-zinc-600 flex items-center justify-center cursor-pointer transition-colors'> {/*& after this input we will create a button */}
                    {showPassword ? <EyeOffIcon size={14}/> : <EyeIcon size={14}/>}
                  </button> {/*button type will be button & after that we will add onClick in this onClick add the arrow function & let's add setShowPassword  & simply add !showPassword */}
                  {/*toggle button for password visibility */}
                </div>
            </div> {/*& after that within this div only here we will add one button so we can toggle the password visibility  */}
            {/*after that we have to add a submit button */}
            <button type='submit' disabled={loading} className='w-full py-2.5 bg-linear-to-br from-red-600 to-amber-600 
            text-white font-semibold hover:scale-102 disabled:opacity-40 flex items-center justify-center cursor-pointer mt-2
            rounded-lg transition-all'>  {/*now we have to add the button text */}
              {loading && <Loader2Icon className='animate-spin h-3.5 w-3.5 mr-2'/>} {/*if the loading is true in this case we will add the loader2Icon from lucide react & for this icon we will add the animation using the className property*/}
              {isLogin ? "Sign in" : "Sign up"} {/*now after that we will add another curly braces{} where we have to add the text */}
              {/*so just add isLogin state, if it(isLogin) is true in this case we will add the button text sign in & if it is false then we will add colon(:) & provide the button text sign up*/}
            </button> {/*then we have to add the disabled property for this button(if the loading is true it is disabled(button)) */}
          </form>
          <p className='text-sm text-zinc-400 mt-8 pt-6 border-t border-zinc-100 font-sans'>{/*just after this form here we will add some message. so we will add the p tag & in this p tag we will use the ternary operator(?) */}
            {isLogin ? (   //use isLogin(state),if isLogin is true then we will add this parenthesis & add the fragment(<>)
              <>
                New to BuilderAI?{" "} {/*in the first one we will add the text called New to BuilderAI then we will add this {" "}*/}
                <Link to="/register" className='text-zinc-900 font-medium hover:underline'>  {/*after that we have to add a link(tag from react-router-dom) that will change the route */}
                  Create an account{/*in this link we will add the message called create an account */}
                </Link> {/*for this link we have to add the two property '/register' so it will change the route to register & after that we have to add the classes */}
              </>
            ) : ( //& if it(isLogin) is false then we will add colon(:) & another parenthesis & here we will also add this fragment(<>)
              <>
                Already have an account?{" "} {/*in the second one we will add the text called Already have an account then we will add this {" "}*/}
                <Link to="/login" className='text-zinc-900 font-medium hover:underline'>  {/*then we will change the path to login*/}
                  Sign in here{/*in this link we will add the message called Sign in here */}
                </Link> {/*for this link we have to add the two property '/register' so it will change the route to register & after that we have to add the classes */}
              </>
            )} {/*for changing the routes these two links will be */}
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthPage

//in this Authpage we can display either login or registration page(& it is redirecting us to '/login')

//now design our Auth page for user login and registration
