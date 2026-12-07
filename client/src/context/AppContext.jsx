//context folder ke andar context.js file hai => context file is to store the global states and function that will be used in entire application

//in this app context. let's create a new context using create context
import React,{createContext, useCallback, useContext,useEffect,useRef,useState} from "react"
import api from '../api/api'
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import debounce from "lodash.debounce"

//so,just add AppContext
const AppContext=createContext(undefined)//createContext is used to create a new context. and we will provide the initial value of the context as undefined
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

    //States
    const [projects,setProjects]=useState([]); //state name is projects then setter function setProjects equal to useState & initialise it using empty arr[]
    const [loadingProjects,setLoadingProjects]=useState(true);//by default it will be true(this state loadingProjects)
    const [activeProject,setActiveProject]=useState(null);//default value be null
    const [loadingActiveProject,setLoadingActiveProject]=useState(true);
    const [chatLoading,setChatLoading]=useState(false);
    const [generatingProject,setGeneratingProject]=useState(false);
    const [activeFile,setActiveFile]=useState("/App.js");//& provide "/App.js" [& by default the active file will be App.jsx]
    const [showCode,setShowCode]=useState(false);//we will use it to display our code using sandbox

    const activeProjectIdRef = useRef(null);
    const savers = useRef(new Map());
    const pendingFiles = useRef(new Map());


    //Auth Actions    [here we will make or create a function that will check the user state]
    const checkSession = useCallback(async () => {
        try {
            const { data } = await api.get("/api/auth/me");
            setUser(data?.user ?? data ?? null);//[so once the application gets loaded it will check the session & call the api & if the user data is availiable it will set the user so that instead of displaying login page it will directly open the HomePage]
        } catch (error) { 
            setUser(null);
        } finally {
            setLoadingUser(false);
        }
    },[]);

    //now after this we have to add useEffect to execute this function (so just add useEffect)
    useEffect(() => {
        checkSession();
    }, [checkSession]);

    useEffect(() => {
        activeProjectIdRef.current = activeProject?._id ?? null;
    }, [activeProject?._id]);

    //now we will add the functions also. using that we can submit this form(it will either call the sign in or sign up function)
    const login=useCallback(async(email,password)=>{ //let's create a function login [async arrow function, in this parameter we will get the email & password(bcoz for login we need the email & password)]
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
    },[navigate]);//so we have created the login function (similarly we have to create the registration function)

    const register=useCallback(async(name,email,password)=>{ //let's create a function registration [async arrow function, in this we will get 3 parameter that will be name, email & password(bcoz for register we need the name, email & password)]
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
    },[navigate]);//so we have added the login & registration function.after that we have to add these functions ion the value so that we
    //can access it in any other file. so let's come here in this value & provide login & register

    const flushAllSaves = useCallback(async () => {
        const flushPromises = [];
        for (const saver of savers.current.values()) {
            if (typeof saver.flush === "function") {
                flushPromises.push(Promise.resolve().then(() => saver.flush()));
            }
        }
        if (flushPromises.length > 0) {
            await Promise.allSettled(flushPromises);
        }

        const retryEntries = Array.from(pendingFiles.current.entries());
        if (retryEntries.length > 0) {
            const results = await Promise.allSettled(
                retryEntries.map(async ([projectId, files]) => {
                    await api.put(`/api/projects/${projectId}/files`, { files });
                    if (pendingFiles.current.get(projectId) === files) {
                        pendingFiles.current.delete(projectId);
                    }
                })
            );
            const rejected = results.find((r) => r.status === "rejected");
            if (rejected) {
                throw rejected.reason;
            }
        }
    }, []);

    //now in this context,we have already created the login & registration function, after this registration function we will
    //create the next function that will be for logout 
    const logout=useCallback(async()=>{//so let's add const logout equal to async arrow function ()=>{}
        //now in this one we will try & catch statement
        try{//& in the try block we will make the network request using await api.post() method [& here we will add the path, that will be "/api/auth/logout"]
            await flushAllSaves();
            await api.post("/api/auth/logout")
            // Logout hone par pending debounced saves cancel kar do
            savers.current.forEach((saver) => saver.cancel());
            savers.current.clear();
            pendingFiles.current.clear();
            setUser(null)//after that we will add the setter function(setUser) & we will set the user null(through this setUser setter function)
            setProjects([])//after that setProjects,& in this setProjects() provide the empty arr[] 
            setActiveProject(null)//then we will add setActiveProject & in this activeProject we will add null
            toast.success("Logged out successfully")//after that we will add toast notification,so we will add toast.success() & provide the message that is logged out successfully
            //& after logout, we have to navigate the users on login page,(so for that here we have the navigate function,so let's use it here) after this notification simply add navigate & provide the path
            navigate("/login")//after this notification simply add navigate & provide the path[for navigate the users on login page after logout], so it will open the login page after logout
        }
        catch(err){//now come to the catch block, here we will add error
            console.error("Logout failed:", err);//then we will add console.error
            // & then we will add the toast notification that is toast.error login failed 
            if (!err?.saveToastShown) {
                toast.error(err?.response?.data?.error || "Logout failed");
            }
        }//to display the toast notification we have to open our App.jsx & in this one we have to add the toaster tag
    },[flushAllSaves,navigate])

    // Project Actions

    //after that we will create the function to load the projects from API
    const loadProjects=useCallback(async()=>{//so just add the function that is const loadProjects & create a async arrow function ()=>{}
        if(!user) return;//so here we will add the if statement (if not of user means if user is not available in this case simply add return)
        //& if the user user is available in this case we will continue it (so just add the try & catch blcok)
        try{//in this try block we will add const data equal to await & provide the api.get() method & provide the endpoint that is "/api/projects"
            const {data}=await api.get("/api/projects")//& provide the endpoint that is "/api/projects"
            //now after that simply use the setProjects, in this setProjects provide the data
            setProjects(data);
        }
        catch(err){//now come here in the catch block, we will add the error & provide console.error()
            console.error("Failed to list projects:", err);//& then provide the toast.error() that is "Failed to load projects list"
            toast.error("Failed to load projects list")
        }//then we will add the finally block
        finally{//in this finally block,we will provide the setLoadingPojects() & make it false
            setLoadingProjects(false);
            //(so by default setLoadinProjects will be true it means the loadingProjects will be true,& after that we will make it false)
        }     
    },[user]);

    //and after that let's add another function to load the individual project
    //so simply add const loadProject equal to async arrow function ()=>{}, 
    const loadProject=useCallback(async (id, silent=false)=>{//to load the individual project,we have to provide the project id. so just add the parameter here
        //that will be id & we will add the next parameter that is silent equal to false(so default value is false)
        if(!user) return//so here we will add the if statement (if not of user means if user is not available in this case simply add return)
        //then we will add is not of silent, in this case just add the setLoadingActiveProject(),& make it true
        if(!silent) setLoadingActiveProject(true)//after that provide try & catch block,so in this try block let's add this statement
            try{//that is data equal to await api.get() & provide the endpoint(path)
                const {data}=await api.get(`/api/projects/${id}`)//& provide the endpoint that is "/api/projects/${id}" so we will insert the id in the parameter
                setActiveProject(data);//now after that just use the setActiveProject & provide tha data

                //Default file selection:                      [then let's add the comment default file selection]
                const files=Object.keys(data.files || {});//so here we will add const file equal to obj.keys(data.files)
                if(files.length>0){//then we will add if statement (if files.length is greater than 0),
                    //in this case we will add setActive file, & in this one insert one arrow function()=>{}
                    setActiveFile((prev)=>{//here we will get the previous data & then we will add if statement
                        if(files.includes(prev)) return prev;//if file.includes() & previous, if it is true then simply add return previous(prev)
                        if(files.includes("/App.js")) return "/App.js"; //then we will add another if statement,if files.includes() App.js then we will return App.js
                        return files[0];//after that we will add the return,& provide the file using this files index 0
                    })
                }
            }//then we will add the statement in the catch block
            catch(err){//so just come here in the catch block,& we will add the error
                console.error("Failed to load project:", err);//& then add console.error
                if(!silent){//then we will add if statement(if not of silent, in this case just add the toast notifacation using toast.error)
                    toast.error("Failed to load project details");
                    navigate("/");//& then we will add the navigate,so we will navigate the users on HomePage("/")
                }
            }//then we have to add the finally block
            finally{//& let's add if not of silent,then provide setLoadingActiveProject(),& make it false
                if(!silent) setLoadingActiveProject(false);
            }
    },[user,navigate]);//after that we will automatically call the active project a status

    //Automatically Poll active project status if generating or oending:                  
    //[if the status is generating or pending it will automatically try to fetch the latest update,so here we will try to fetch the latest update]
    //so here will add the useEffect(in this useEffect,we have added one arrow function,& then , dependency arr[],in this 
    //dependency arr we will add the active project,if it is available then ._id then add comma activeProject.status & then
    //comma provide the loadProject, then provide user => so if any of these data changes )
    useEffect(()=>{
        if(!activeProject?._id || !user) return;//now in this one just add if not this then simply return
        const isOngoing=activeProject.status === "generating" || activeProject.status === "pending" || activeProject.status === "revising";
        //next we will add const isOngoing equal to activeProject.status() is equal to generating,it means it is generating 
        //the project,then we will add or(||) activeProject.status is pending(if the status is pending) or(||) activProject.status
        //is equal to revising [so in these cases,this isOngoing will be true,& when isOngoing is true,just add the if statement]
        if(isOngoing){//if this(isOngoing) is true, in this case we will use setChatLoading(),& make it true
            setChatLoading(true);
            const interval=setInterval(()=>{//then we will add const interval equal to setInterval(), & in this setInterval add the arrow function ()=>{}
                loadProject(activeProject._id, true)//& in this arrow function,let's add loadProject() & in this loadProject provide the activeProject._id & commma true
            },2000)//& provide the time 2000 millisec
            //after this here we will add the return & provide the arrow function like this()=> & simply add clear interval in this
            return ()=>clearInterval(interval);//in this clearInterval(), provide our interval 
        }//now we will add the else statement also
        else{//in this else statement,we will add setChatLoading & make it false
            setChatLoading(false);
        }
    },[activeProject?._id, activeProject?.status, loadProject, user])//so if any of these data changes then it will execute
    //this arrow function

    //next we have to add another function handleGenerate, using that generate the project 
    const handleGenerate=useCallback(//so just add const handleGenerate equal to useCallback(),& in this useCallback let's add async arrow function()=>{}
        async (prompt)=>{//now in this function we have to add the prompt as parameter,[bcoz using the prompt we have to generate the project]
            if(!user) return; //so let's add if not of user,then simply add return
            setGeneratingProject(true);//then we will add setGeneratingProject(),& make it true
            //then to generate the project we have to make the network request,(so we will make it inside the try block), so we have added try & catch block
            try{//here we will add const data equal to await api.post(), & provide the endpoint(path => "/api/projects")
                const {data}=await api.post('/api/projects', {prompt})//& provide our prompt,that will be used to generate the project
                toast.success("AI Agent is planning structure...")//then we have to add the toast notifiaction,so just add toast.success(),& let's add the message
                //then we have to add the navigate here[so just add the navigate("") & we have to navigate the users on builderPage]
                navigate(`/builder/${data._id}`)//path of the builder page is(dynamic) => `/builder/${data._id}`  [data._id => means project id]
            }//now let's come in this catch block
            catch(err){//in this catch we will add the error, then add console.error()
                console.error("Failed to generate project:", err)
                //then we will add the toast notification, so just add toast.error()
                toast.error(err?.response?.data?.error || "Failed to generate project")
            }//& then we will add the finally block
            finally{//in this finally block, we will add setGenerating()[provide setGeneratingProject(),& make it false]
                setGeneratingProject(false);
            }
        },[navigate,user]//& after that we will add comma & dependency array[],in this dependency array it will be navigate & user
    )

    //after that we will add another function,that is handleDelete(),        [using that Delete the project]
    const handleDelete=useCallback(//so just add const handleDelete equal to useCallback(),& in this useCallback let's add async arrow function()=>{}
        async (id)=>{//now in this function we have to add the id as parameter,[bcoz using the id(of project) we have to delete the project]
            if(!user) return; //so let's add if not of user,then simply add return 
            //then to delete the project we have to make the network request,(so we will make it inside the try block), so we have added try & catch block
            try{//here we will add await api.delete(), & provide the endpoint(path => "/api/projects") to delete the project (with this project-id)
                await api.delete(`/api/projects/${id}`)//& provide the project-id{id},that will be used to generate the project
                //then we will add the setter function,here we will add setProjects(),& provide the arrow function()=> with the prev data in the parameter
                setProjects((prev)=>prev.filter((p)=>p._id !==id ));//& provide the prev.filter(),& here let's get the individual project(p) & provide p._id not equal to id
                toast.success("Project deleted successfully")//then we will add toast notification means toast.success(), & provide the message
            }//now let's come in this catch block
            catch(err){//in this catch we will add the error, then add console.error()
                console.error("Failed to delete project:", err)
                //then we will add the toast notification, so just add toast.error()
                toast.error("Failed to delete project");
            }
        },[user]//& after that we will add comma & dependency array[],in this dependency array it will be user
    )//so we have created handleDelete function also

    //in this AppContext we will create our function(handleChat) to load the chat (or to handle the chat)
    const handleChat=useCallback(//let's add const handleChat equal to useCallback(),in this useCallback just add async arrow function, async()=>{}
        async(prompt)=>{//now in this function just add the prompt as parameter,& then let's add if statement,if not of
                {/*activeProject or(||) not of user then simply add return,then we will use the setter function setChatLoading(),& make it true*/}
            if(!activeProject || !user) return;
            const projectId = activeProject._id;
            setChatLoading(true);{/*add setChatLoading(),& make it true*/}
            {/*after that we will add try-catch block*/}
            try{//in this try block we will make the api call,so just add const data equal to await & use the api.post() 
                const {data}=await api.post(`/api/projects/${activeProject._id}/chat`,{prompt});//& this one just add `` & provide the 
                {/* /api/projects & provide the project id using this ${} activeProject._id & then add /chat ,so this is our 
                endpoint(path), then provide our prompt so just add curly braces{} prompt*/}
                if (activeProjectIdRef.current !== projectId) return; // stale response
                setActiveProject(data)//now after that here we will add setActiveProject(),& in this provide this data (in this setter function)
                if(data.errors?.length>0){//after that we will add if statement,if data.errors & data.errors.length>0
                    toast.error(`${data.errors.length} revision patch(es) failed`);//in this case we will display toast notification, so just add toast.error(),& this error message
                }else{//after that we will add the else statement also,in this else statement we will add toast.success() & 
                    toast.success(`Updated to version ${data.version}`);//& add the message is updated to version
                }
            }
            catch(err){//then here we will come in the catch block,we will get the error,then we will add console.error
                if (activeProjectIdRef.current !== projectId) return;
                console.error("Revision request failed:",err);
                toast.error(err?.response?.data?.error || "Revision request failed");//then we will add toast.error() & this message
            }//then we will add the finally block
            finally{//& in this finally block,we will use setChatLoading(),& make it false
                if (activeProjectIdRef.current === projectId) setChatLoading(false);
            }
        },[activeProject,user]
    )
    //& after this function,we will add comma & provide the dependency arr[],in this dependency arr we will add activeProject,,user

    //so we have added handleChat() function
    
    const debouncedSave=useCallback((files,id)=>{
        if (!id) return;
        pendingFiles.current.set(id, files);
        let saver = savers.current.get(id);
        if (!saver) {
            saver = debounce(async (f) => {
                try{
                    await api.put(`/api/projects/${id}/files`, {files: f});
                    if (pendingFiles.current.get(id) === f) {
                        pendingFiles.current.delete(id);
                    }
                }
                catch(err){
                    console.error("Failed to auto-save files:", err);
                    toast.error(err?.response?.data?.error || "Failed to save code modifications");
                    err.saveToastShown = true;
                    throw err;
                }
            },1000);
            savers.current.set(id, saver);
        }
        saver(files);
    },[]);

    // Jab activeProject._id badle, toh pichhle project ke pending save ko flush karo (agar user logged in hai)
    useEffect(() => {
        const prevId = activeProject?._id;
        return () => {
            if (!prevId) return;
            const saver = savers.current.get(prevId);
            if (saver) {
                if (user) {
                    saver.flush();
                } else {
                    saver.cancel();
                }
            }
        };
    }, [activeProject?._id, user]);

    useEffect(() => {
        const map = savers.current;
        return () => {
            map.forEach((saver) => saver.cancel()); // cancel pending debounced timers on unmount
            map.clear();
        };
    }, []);

    

    const updateProjectFiles=useCallback(
        async (newFiles) => {
            if (!activeProject?._id || !user) return;
            setActiveProject((prev) => (prev ? { ...prev, files: newFiles } : prev));
            debouncedSave(newFiles, activeProject._id);
        },[activeProject,user,debouncedSave]
    )


    //Projects Actions:

    //after creating these states & function let me pass it through this value:
    return(//after that here we will add the return statement [& in this return simply provide AppContext.Provider]
        <AppContext.Provider value={{//here we will provide the value,so in this value we can pass all the states and functions that will be used in entire application,so let's simply add value & in this one just add the empty object for now means: {}) 
            user,  //we have to pass our context here in the value object(so, in this value object just add user,loadingUser)
            loadingUser,
            login,
            register,
            projects,//so in this value provide the projects & other states
            loadingProjects,
            activeProject,
            loadingActiveProject,
            chatLoading,
            handleChat,
            generatingProject,
            activeFile,
            showCode,
            setActiveFile,
            setShowCode,
            loadProjects,//then we will add the loadProjects, this is the function,
            loadProject,//after that loadProject function, that will load individual project 
            handleGenerate,//then add handleGenerate function
            handleDelete,
            logout,
            updateProjectFiles
            //now we can access these states & function in any component [so open App.jsx, & here we will get the require data]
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