import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../components/Loading';
import { AlertCircleIcon } from 'lucide-react';
import FullPagePreview from '../components/FullPagePreview';
import api from '../api/api';
import { useAppContext } from '../context/AppContext';

const PreviewPage = () => {
  const {id}=useParams();//in this one we need the project_id,so just add const id equal to useParams(),

  //then we need the data from context(AppContext)

  //here let's add const curly braces{},we will add the activeProject,we can preview the ActiveProject only,so just add the
  //activeProject as project, then we will add comma loadingActiveProject as loading,then we will add loadProject function
  //& let's get it from the useAppContext()
  const {activeProject: project, loadingActiveProject: loading, loadProject}=useAppContext();
  //so we have the data,& one id from useParams

  //now after that here we will create the useEffect,where we will fresh the public project
  useEffect(()=>{ //so just add useEffect(),& add arrow function()=>{}
    if(id){ //& simply add if statement, if id ,when the id is available,
      loadProject(id);//then we will add the loadProject() & provide the id
    }
  },[id]) //& provide the dependency arr[],in this dependency add id & loadProject(so it will be our id, i.e. project_id)

 //after that let's add if statement,if loading is true,then in this case simply mount the Loading component
 //then we have if statement,if loading or (||) not of project
  if(loading || !project){ //in this case we will return the Loading component 
    return <Loading/> 
  }//so, just add return & provide the Loading component 
  //now if the loading is false, then create another if statement,so just add if & here we will add error or(||) not of project(means project is not available)
  

  //& simply provide the return statement with the FullPagePreview(component) & provide the files,& files will be project.files
  return ( //now we have the return,in this final return we will return our component(so just add FullPagePreview),now in this
    //component we have to provide the files{},so let's add the files{},& it will be our project.files
    <FullPagePreview files={project.files}/>
  )
}

export default PreviewPage

