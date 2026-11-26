import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import BuilderHeader from '../components/BuilderHeader'
import { FolderTreeIcon, MessageSquareIcon } from 'lucide-react'
import ChatPanel from '../components/ChatPanel'
import FileExplorer from '../components/FileExplorer'
import PreviewPanel from '../components/PreviewPanel'
import AgentProgressDashboard from '../components/AgentProgressDashboard'
import PublishModal from '../components/PublishModal'
import { exportProjectZip } from '../utils/exportProject'
import api from '../api/api'
import toast from 'react-hot-toast'

const BuilderPage = () => {
  //now after that here we need the id also(so, if i open the webpage you can see the id in the url),so we have to find the 
  //id from url, for that just add const curly braces{} id equal to useParams()
  const {id}=useParams()//so here we are getting the id 
  const navigate=useNavigate()//& after that let's get the navigate function also[so just navigate=useNavigate()]  [& import this useNavigate from react-router-dom]

  //after that here we have to create some states
  const [leftTab,setLeftTab]=useState("chat");//so i provide leftTab & setter function setLeftTab is equal to useState(),& let's initialise it using "chat"(so we have the initial value "chat" in the leftTab)
  const [publishing,setPublishing]=useState(false);//here we will add a state name called publishing & setter function name is setPublishing & by default it will be false
  const [publishUrl,setPublishUrl]=useState(null);//next state is publishUrl & the setter function name is setPublishUrl(so let's initialise it using null),so the publishUrl be null by default

  //in this one we need some data from context(so,here we will add const & extract the data from useAppContext)
  const {activeProject,loadingActiveProject,activeFile,showCode,setActiveFile,setShowCode,loadProject,logout,chatLoading,handleChat}=useAppContext()
  //now from here we will get the active project,after that let's get the loading active project,after that let's get the 
  //active file,then we will get showCode,then setActiveFile,after that setShowCode,then we will get the loadProject(to load
  // the individual project data),then we will get the logout,and we are getting all these data from context

  //in the AppContext we have the chatLoading(state), so we can simply get this chatLoading from this context(useAppContext)
  //& get the handleChat function here(that is created in AppContext) by providing handleChat using useAppContext

  

  //now after that we have to load the project data,for that here we will add one useEffect
  useEffect(()=>{//in the useEffect(),create the arrow funcction & provide a dependency arr[]
    //now within this function,first we will check the Id is available or not
    if(!id) return;//so if i add not of id,in this case simply add return & stop the execution of this function[id means project id]
    loadProject(id);//now suppose the id is available in this case we will use the loadProject(),& provide the parameter that is id
  },[id , loadProject])//that here let's add the dependency[],(so in the dependency we will add the id & loadProject)
  //so if any of this changes,it will again reload the project data

  //now after that we will add anothher useEffect
  useEffect(()=>{//so here in this one,we will add if not of id or(||) not of activeProject in this case we will add the return
    if(!id || !activeProject) return;//after that we will add next if statement, here we will add if & here we will use the activeProject.status =>so we will check the status of our active project
    if(activeProject.status === "pending" || activeProject.status === "generating"){//so if the status of our activeProject
      // is equal to pending or generating,so in this case we have to wait for few more seconds
      const interval=setInterval(()=>{//so let's add const interval equal to setInterval(),in the setInterval create the arrow function()=>{} & provide the time 1500 milli-sec
        loadProject(id,true)//& here let's add the loadProject(),& in the loadProject provide the id & comma true
      },1500)
      return ()=> clearInterval(interval);//now after that here we can add the return,& in the return simply add the arrow function
      //()=> that will call our clearInterval(),& in the clearInterval provide the interval(that is available here)
    }
  },[id,loadProject,activeProject?.status])//now in the dependency arr[] we have added the id,then loadProject & then add activProject
  //so it will fetch the individual project data(& we will get the project id from the useParams), after that we can display 
  // these data on our webpage

  //let me create this function(handleOpenPreview) first
  const handleOpenPreview=()=>{//const handleOpenPreview,it will be one arrow function,in this handleOpenPreview let's add if statement
    if(!id) return;//if not of id,then simply add return
    window.open(`/preview/${id}`, "_blank")//else we will add the window.open() & provide & provide the path[so just add `` /preview/${id}
    //& in the path provide our id,so it will open this path,then we will add comma "_blank"
  }

  const handlePublish=async()=>{//so let's add the handlePublish function here,const handlePublish equal to async arrow function ()=>{]
    if(!id) return;
    setPublishing(true)
    try{
      await api.post(`/api/projects/${id}/publish`);
      const url=`${window.location.origin}/publish/${id}`;
      setPublishUrl(url);
      toast.success("Website published successfully!");
    }
    catch(err){
      console.error(err?.response?.data?.error || "Publish failed");
    }
    finally{
      setPublishing(false)
    }
  }

  const handleDownload= ()=>{//let's create this handleDownload
    if(!activeProject) return;
    exportProjectZip(activeProject);
  }
  
  //before this return(below),let's add one if statement
  if(loadingActiveProject || !activeProject){//if loadingActiveProject or(||) not of activeProject (so if the active project
    //is still loading or project is not available(it means active project is not available),so in this case simply add return
    return <Loading/>//& simply add return & we will return the Loading component(& import it from components folder,it has been mounted(Loading))
  }//so if the project is loading,then it will diaplay the loading component 

  return (//else it will come to this another return statement
    <div className='h-screen flex flex-col bg-white overflow-hidden text-zinc-900 relative'>{/*let's add some class for  parent div*/}
    {/*now within this div we have to add the header section of our builder page,so to display the header we will create a seperate component*/}

      {/*Top Bar Header */}
      <BuilderHeader 
      projectName={activeProject.name}
      version={activeProject.version}
      showCode={showCode}
      publishing={publishing}
      onToggleShowCode={()=>setShowCode(!showCode)}
      onOpenPreview={handleOpenPreview}
      onPublish={handlePublish}
      onDownload={handleDownload}
      onBack={()=>navigate("/")}
      onLogout={logout}
      />
      {/*& here we will add BuilderHeader from the components,after that here we have to provide the props,so first we will 
      add the project-name,so in this project-name just add the activeProject.name,then we will add the version,in the version
      just add activeProject.version,after that we will add showCode in the showCode provide the same showCode,then we will add
      the publishing,here also we will add the publishing,after that we will add the onToggleShowCode it will be one arrow function,
      & provide the setShowCode() & in setShowCode() provide the not of showCode,next we will add onOpenPreview,in this 
      onOpenPreview we will add or provide (handleOpenPreview) function,after that we will add onPublish in this one we will
      add the function that is handlePublish,now we will add our next props,so it will be onDownload equal to & in this onDownload
      we will add the handleDownload function,& let's add our next props,so the next props is onBack,in this onBack we will 
      add the arrow function,& simply call our navigate function & provide the path,it will be "/" that is the HomePage,
      now we will add onLogout,in this onLogout we will call our logout function,after mounting this component(BuilderHeader)
      & providing all the props,*/}


      {/*after that we have to display our main content for this Builder Page,(so we will divide this main content area in 
      two parts,in the left & right side)*/}

      {/*Main Layout */}

      {/*under this main layout create a div, & create the flex layout here,so we have added flex then overflow hidden,& here
      we have added flex-1,so it will use the entire space available in the row,then we have to add the layout in two column in the left & right side*/}
      <div className='flex-1 flex overflow-hidden'>
        {/*Left Sidebar: (so here we have to add the sidebar)*/}
        <div className='w-[320px] shrink-0 flex flex-col border-r border-zinc-200 bg-white'> {/*so in this left sidebar create a div*/}
          {/*Sidebar Tabs*/}  {/*in this one div we have to add Tabs*/}
          <div className='flex border-b border-zinc-100'>{/*& here create a div(now in this div just use the flex layout*/}
            {/*here we have to add the buttons for each tabs*/}
            <button onClick={()=>setLeftTab("chat")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium cursor-pointer
              ${leftTab === "chat" ? "text-zinc-900 border-b-2 border-zinc-900" : "text-zinc-400 hover:text-zinc-700"}`}
            >{/*& in this button we will add the icon(MessageSquareIcon) */}
              <MessageSquareIcon size={13}/> Chat {/*next provide the size for this icon,& then we have to add the text(Chat) of this button*/}
            </button>{/*after that here we will add the onClick() property,& in this onClick we will add the arrow function()=>
            & in this arrow function,we will use one setter function(i.e. add setLeftTab() ),in this setLeftTab let's add the value here
            so the value will be "chat" ,after that we have to add some classes in the first button,so provide the className property &
            insert the dynamic classes using this template literal(if leftTabChat is true,then in this case just provide these
            text-color,border-color,& border,then add the colon: for else here we will update the color for leftTab*/}

            {/*now after adding this button,you can see here we have the left sidebar,where you can see the first tab that is chat*/}

            {/*so we have added another button,in this 2nd button we will add the leftTab or setLeftTab(),it will be files,
            now after that here we will use the classes again,so here also we have to add some dynamic classes*/} 
           <button onClick={()=>setLeftTab("files")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium cursor-pointer
              ${leftTab === "files" ? "text-zinc-900 border-b-2 border-zinc-900" : "text-zinc-400 hover:text-zinc-700"}`}
            >
              <FolderTreeIcon size={13}/> Files {/*next we will provide the icon(i.e. FolderTreeIcon,& the add text(Files)*/}
            </button>
            {/*[so in the left side we can display the "chat" or we can display the files]*/}
          </div>

          {/*Sidebar Content*/}
          <div className='flex-1 overflow-hidden'>{/*for this sidebar content let's add a div,then we will use the turnary operator in this div*/}
              {//let's add curly braces {} ,so in this curly braces just add leftTab, & if leftTab equal to chat in this case
                leftTab === 'chat' ? (//in this case,here we have to display the chat panel,so add(mount) this ChatPanel 
                  //component,& provide the messages,it will be activeProject.messages,then add onSend,in this onSend we will
                  //add one function(handleChat),& after that let me add one more props that is loading,so it will be chatLoading
                  <ChatPanel messages={activeProject.messages} onSend={handleChat} loading={chatLoading}/>
                ) : (//& after that add colon: parenthesis(), & here we will add another div,here we have to display the file explorer*/}  {/*so let's add component for our files(so we have to create File Explorer component & add it here)*/}
                  <FileExplorer files={activeProject.files} activeFile={activeFile} 
                   onFileSelect={(path)=>{
                     setActiveFile(path);
                     setShowCode(true);
                   }}/>
                )//now after that,we have to mount our file explorer component in our Builder page,now provide some props here,
                //so just add the files,it will be activeProject.files after that provide the activeFile,in the activeFile simply
                //provide the activeFile,after that provide the onFileSelect(),in this onFileSelect let's add the arrow function()=>{}
                //& in this function parameter we will get the path,now in this function just use the setter function setActiveFile()
                //& in this setActiveFile provide the path,then we will add setter function setShowCode(),& make it true
              }
          </div>
          {/*so we have to create the seperate component for chat panel & file explorer(that will be displayed here)*/}
        </div>

        {/*& in the right side we will display the preview of the generated project,or we can display the code also*/}

        {/*Preview / Code Area */}
        <div className='flex-1 overflow-hidden'> {/*so, here let's add a div,in this div we will add flex-1 & overflow-hidden*/}
          {/*& then just add curly braces{},in this curly braces we will add activeProject.status,is equal to pending,or(||)
          activeProject.status equal to generating, or(||) activeProject.status equal to failed,so in these cases we have to
          display loader or progess,so just add the turnary operator(?) & here we will add the loading component for now,later
          we will replace this loading component(so we have mounted this Loading component here as of now),then we will add
          else statement, so just add colon(:) & another parenthesis(),& in this one we will display our preview panel,so just
          add the p tag & let's add text previewPanel,so it will be displayed in the right side(this preview panel)*/}
            {activeProject.status === "pending" || activeProject.status === "generating" || activeProject.status === "failed" ? (
              <AgentProgressDashboard project={activeProject}/>
            ) : ( //so we will create a seperate component for our preview panel(that will be displayed in the right side,when we can click on any file)
              <PreviewPanel project={activeProject} activeFile={activeFile} showCode={showCode}/>
            )}
        </div>
        {/*if i click on any file it will display the file in the right side,(that we have to create), so this file will become
      active file(when we click on any file) & it will be displayed in the right side,so in the right side we can display
      the file preview,so file preview created here*/}

      </div>
      {publishUrl && <PublishModal publishUrl={publishUrl} onClose={()=>setPublishUrl(null)}/>}
      {/*let's add curly braces,just add publishUrl,& if it is available then we will mount our PublishModal,now in this 
      PublishModal provide the props,so just provide publishUrl{} & in this publishUrl provide publishUrl,then we will add 
      the 2nd props that is onClose{}, in this onClose just add the arrow function()=> & here use the setter function 
      setPublishUrl(),& simply provide null,so when we don't have the url,it will close it */}
    </div>
  )
}

export default BuilderPage
//so after completing our Homepage,next we have to create our Builder page


//after that let me click on this project(on Home page),so you can see it is opening the another route(/builder/proj-1), [proj-1 => is the project id]
//& you can see it(this url when click on any project on Home page) is opening the builder page,so we can click on any 
//project to open the project builder page.

//so we can click on any project to open the project builder page,where we can update this project or we can publish this 
//project,we can preview the project [so we have to design the project builder page]
