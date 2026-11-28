import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../components/Loading';
import { AlertCircleIcon } from 'lucide-react';
import FullPagePreview from '../components/FullPagePreview';
import api from '../api/api';

const PublishPage = () => {
  const {id}=useParams();//in this one we need the project_id,so just add const id equal to useParams(),
  const [project,setProject]=useState(null);//now after that we need some states,so just add project & setProject,equal to useState(),& initialise it using null
  const [loading,setLoading]=useState(true);//now after that we will add const loading,setLoading equal to useState(),& initialise it using true
  const[error,setError]=useState("")//then we will add const error,& setter function setError equal to useState() & by default it will be empty string ""
  //so we have the states,& one id from useParams

  //now after that here we will create the useEffect,where we will fresh the public project
  useEffect(()=>{ //so just add useEffect(),& add arrow function()=>{}
    if(!id) return;//now let's add if not of id,then we will add the return
    let isCurrent = true;
    setLoading(true);
    setError("");
    setProject(null);

    //here we will create the async arrow function async()=>{}
    const fetchPublicProject=async()=>{//next we will add const fetchPublicProject equal to await api.get(),& provide the endpoint(path)
      try{//& here we will get the data as response,[so just add const data equal to await api.get()]
        const {data}=await api.get(`/api/projects/public/${id}`) //& in this endpoint provide our project_id
        if (!isCurrent) return;
        //& we will set the data using the setter function setProject()
        setProject(data)//now after that we will get the data,so just use setProject(),in this setProject just provide the data that we are getting from the network request
      }
      catch(err){
        if (!isCurrent) return;
        console.error("Failed to load public project:",err);//then we will add the console.error
        setError(err?.response?.data?.error || "This website is not available or not published yet.");//after that we will add the setError(),so in this setError we have added this response or(||) this message
      }//& then we will add the finally block
      finally{//& in the finally block,we will use setLoading(),& we will make it false
        if(isCurrent) setLoading(false);//loading(state) is true by default,so we will make it(loading) false
      }
    }//after that we have to call this fetchPublicProject()
    fetchPublicProject();
    return () => {
      isCurrent = false;
    };
  },[id]) //& provide the dependency arr[],in this dependency add id(so it will be our id, i.e. project_id)

 //after that let's add if statement,if loading is true,then in this case simply mount the Loading component
  if(loading){
    return <Loading/> 
  }//so, just add return & provide the Loading component 
  //now if the loading is false, then create another if statement,so just add if & here we will add error or(||) not of project(means project is not available)
  if(error || !project){
    return( //in this case,let's add the return & provide the div
      <div className='h-screen w-screen flex flex-col items-center justify-center bg-zinc-50 px-4 text-center'> {/*now in this div we will add the classes */}
        <div className='w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-600 mb-4'>
          <AlertCircleIcon size={24}/> {/*& in this one we have to add one Icon,so let's wrap this icon inside a div */}
        </div>
        <h1 className='text-lg font-semibold text-zinc-900 mb-1.5'>Website Unavailable</h1> {/*now after that we have to add the title in h1 tag */}
        <p className='text-sm text-zinc-500 max-w-sm leading-relaxed mb-6'>{error}</p> {/*then we will add the description in p tag,so here we will add the description that will be our error message */}
        <div className='text-[10px] font-semiboild uppercase tracking-widest text-zinc-400'>BuilderAI</div>{/*then we will add a div,& in this div let's add the message i.e. >BuilderAI */}
      </div>
    )
  }
  return ( //now we have the return,in this final return we will return our component(so just add FullPagePreview),now in this
    //component we have to provide the files{},so let's add the files{},& it will be our project.files
    <FullPagePreview files={project.files}/>
  )
}

export default PublishPage
