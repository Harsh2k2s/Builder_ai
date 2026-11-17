//context folder ke andar context.js file hai => context file is to store the global states and function that will be used in entire application

//in this app context. let's create a new context using create context
import {createContext, useContext,useEffect,useState} from "react"
import api from '../api/api'

//so,just add AppContext
const AppContext=createContext(undefined)  //createContext is used to create a new context. and we will provide the initial value of the context as undefined
//& in this simply add undefined (because we will provide the value of the context in the provider component)

//now after that we have to create the context provider function (so, just add export function AppContextProvider)
export function AppContextProvider({children}){//& here we will get the parameter(children)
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
    const checkSession=async ()=>{
        try{//in this try block we will make the API call(so we will simply add )
            const {data}=await api.get("/api/auth/me")//now here we will use the method .get & provide the path
            setUser(data.user);//now after that it will return some data so just use setUser & provide the data.user
        }
        catch(error){
            setUser(null)//now after that here we will add the setUser in the catch block, that will be null
        }
        finally{//now after that we will add the finally (& in this finally we will set loading user & let's add false so it will set the loading user false)
            setLoadingUser(false)
        }
    }
    //now after this we have to add useEffect to execute this function (so just add useEffect)
    useEffect(()=>{//in this useEffect create the arrow function and provide the dependency arr
        checkSession()//after that we will add the checkSessioin function here(simply call this function)
    },[checkSession])//in this dependency arr[] just add checkSession
    return(//after that here we will add the return statement [& in this return simply provide AppContext.Provider]
        <AppContext.Provider value={{//here we will provide the value,so in this value we can pass all the states and functions that will be used in entire application,so let's simply add value & in this one just add the empty object for now means: {}) 
            user,  //we have to pass our context here in the value object(so, in this value object just add user,loadingUser)
            loadingUser
        }}> 
            {children}  {/*& within this we will simply provide children (& after that here we will provide the value,so in this value we can pass all the states and functions that will be used in entire application,so let's simply add value)*/}
        </AppContext.Provider>
    )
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