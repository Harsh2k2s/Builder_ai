//context folder ke andar context.js file hai => context file is to store the global states and function that will be used in entire application

//in this app context. let's create a new context using create context
import {createContext, useContext,useEffect,useState} from "react"
import api from '../api/api'
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

//so,just add AppContext
const AppContext=createContext(undefined)  //createContext is used to create a new context. and we will provide the initial value of the context as undefined
//& in this simply add undefined (because we will provide the value of the context in the provider component)

//now after that we have to create the context provider function (so, just add export function AppContextProvider)
export function AppContextProvider({children}){//& here we will get the parameter(children)
    const navigate=useNavigate()
    //[now let's create some states that will be accessible in other components (so, let me first create the state for user)]
    //Auth States: 
    const [user,setUser]=useState(null) //& here we will create the state for user,so just add useState & provide the initial value of user state as null [state name is user & setter function is setUser]
    const [loadingUser,setLoadingUser]=useState(true) //& here we will create the state for loadingUser,
    //so just add useState & provide the initial value of loadingUser state as true [state name is loadingUser & setter function is setLoadingUser]
    //so by default loading user will be true  [means the user is not logged in. and after that we will check if the user is logged in or not. if the user is logged in then we will set the loadingUser to false, means the user is logged in. and if the user is not logged in then we will set the loadingUser to true, means the user is not logged in.]

    //now we can use this user state in any component or any pages or based on this user(state), we can display the Home page
    //or login page,If the user is null then we will display the authentication page (like login or signup/register page)
    //& if the user is availiable in this case we will open the Home page or builder page (& if the user is 
    //loading in this case we will display the loading animation for that we have to create one loading component also)

    //Auth Actions    [here we will make or create a function that will check the user state]
    const checkSession = async () => {
        try {
            const { data } = await api.get("/api/auth/me");
            setUser(data.user);//[so once the application gets loaded it will check the session & call the api & if the user data is availiable it will set the user so that instead of displaying login page it will directly open the HomePage]
        } catch (error) { 
            setUser(null);
        } finally {
            setLoadingUser(false);
        }
    }

    //now after this we have to add useEffect to execute this function (so just add useEffect)
    useEffect(() => {
        checkSession();
    }, []);

    //now we will add the functions also. using that we can submit this form(it will either call the sign in or sign up function)
    const login=async(email,password)=>{ //let's create a function login [async arrow function, in this parameter we will get the email & password(bcoz for login we need the email & password)]
        try{//in this try block we will make the API call or network request
            const {data}=await api.post("/api/auth/login", {email, password});//in this provide the path   [so just add const {data} equal to]
            //& here we have to provide the data that will be email & password for login
            //& after this network request we will get the response (so use the setUser & in this setUser just add the data.user)
            setUser(data.user)
            //after that we will display the toast notification (so just add the toast)
            toast.success("Welcome back!")//in this toast.success just add the message that is welcome back!
            navigate("/")//& after that we have to navigate the users on Homepage (& simply provide '/' that is for HomePage)
        } 
        catch(err){//here we will get the error in catch block, & let's simply add console.error(it will be login failed with the error)
            console.error("Login failed:", err);
            const errMsg = err?.response?.data?.error || "Invalid email or password"; //then we will add const errMsg equal to err.res.data.error or(||) we will add invalid email or password
            toast.error(errMsg);//then we have to add the toast notification (so just provide toast.error, it will be errMsg)
            throw new Error(errMsg);//then we have to add throw new error (& simply add the error object with error message)
        }
    }//so we have created the login function (similarly we have to create the registration function)
    const register=async(name,email,password)=>{ //let's create a function registration [async arrow function, in this we will get 3 parameter that will be name, email & password(bcoz for register we need the name, email & password)]
        try{//in this try block we will make the API call or network request
            //in this try block we will make the API call using api.post() & provide the path
            const {data}=await api.post("/api/auth/register", {name, email, password});//in this provide the path   [so just add const {data} equal to]
            //& here we have to provide the data that will be name, email & password for register
            //& after this network request we will get the response (so use the setUser & in this setUser just add the data.user)
            setUser(data.user)
            //after that we will display the toast notification (so just add the toast)
            toast.success("Account created successfully!")//in this toast.success just add the message that is welcome back!
            navigate("/")//& after that we have to navigate the users on Homepage (& simply provide '/' that is for HomePage)
        } 
        catch(err){//here we will get the error in catch block, & let's simply add console.error(it will be login failed with the error)
            console.error("Registration failed:", err);
            const errMsg = err?.response?.data?.error || "Registration failed"; //then we will add const errMsg equal to err.res.data.error or(||) we will add invalid email or password
            toast.error(errMsg);//then we have to add the toast notification (so just provide toast.error, it will be errMsg)
            throw new Error(errMsg);//then we have to add throw new error (& simply add the error object with error message)
        }
    }//so we have added the login & registration function.after that we have to add these functions ion the value so that we
    //can access it in any other file. so let's come here in this value & provide login & register

    return(//after that here we will add the return statement [& in this return simply provide AppContext.Provider]
        <AppContext.Provider value={{//here we will provide the value,so in this value we can pass all the states and functions that will be used in entire application,so let's simply add value & in this one just add the empty object for now means: {}) 
            user,  //we have to pass our context here in the value object(so, in this value object just add user,loadingUser)
            loadingUser,
            login,
            register
        }}> 
            {children}  {/*& within this we will simply provide children (& after that here we will provide the value,so in this value we can pass all the states and functions that will be used in entire application,so let's simply add value)*/}
        </AppContext.Provider>
    )//so we have added the login & registration function.after that we have to add these functions ion the value so that we
    //can access it in any other file. so let's come here in this value & provide login & register
}
//so we have created one App context provider function

//when the loading user is true it will display the loading animation

//after that we will add one function using that we can easily access this context [so, here just add export function useAppContext]
export function useAppContext(){//& in this function just add [ const context=useContext(AppContext); ]
    const context=useContext(AppContext); //& provide the AppContext here
    if(context === undefined){ //after that we will check if the context is undefined or not. if it is undefined then we will throw an error message
        throw new Error("useAppContext must be used within an AppContextProvider") //& here we will add the error message
    }//so just throw new Error & provide the error message
    return context;//& else [if it is false then in this case simply we will return the context,so just add return context]

}//using this useAppContext we can easily access the context data

//now let's create some states that will be accessible in other components 

//so, let me create the state for user 



//next, we need the user data so that we can redirect the user data so we can redirect the users. if the user is logged in then
//we will redirect the users on homepage & if the user is not logged in this case we will redirect the users on login or registration page.
//for that we have to create one context file.