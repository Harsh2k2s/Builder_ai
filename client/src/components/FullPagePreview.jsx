import React, { useMemo, useState } from 'react'
import { detectDependencies } from '../utils/sandpackUtils';
import SandpackErrorMonitor from './SandpackErrorMonitor';
import { SandpackLayout, SandpackPreview, SandpackProvider } from '@codesandbox/sandpack-react';

 //now here we need the file,then only we can display the preview,so just get the files as props(destructuring ke through)
const FullPagePreview = ({files}) => { //so now we have the files here, & after that 
    const [showErrorOverlay,setShowErrorOverlay]=useState(true);

    //converts live files to Sandpack format
    const sandpackFiles=useMemo(()=>{//after that in this arrow function,just add const spFiles equal to {} blank arr
        if(!files) return {} //we will add if statement,if not of files,so when we don't have this files then simply add return,& return the empty object{}
        //after that we will add spFiles(sandpack files)
        const spFiles={};//then we will add for of (in this for of, we will add const then we will add the arr[] path & content,
        //of Object.entries(),then add files)
        for(const [path,content] of Object.entries(files || {})){//after that just add const fileCode equal to typeof content equal to string
            spFiles[path]={//after that we will add spFiles[],& add path equal to & provide the code: it will be fileCode,then add 
                code: content,
            }
        }//after that here let's add return, in this return we will simply add the spFiles(sandpackFiles)
        return spFiles;
      },[files])//& then we will add(provide) the dependency arr[],in this dependency add files(that we are getting as props)
    
    
      //Detect dependencies from import statements using liveFiles
      const dependencies=useMemo(()=>{//so here just add const dependencies equal to useMemo(),& in this useMemo let's add the arrow function()=>{}
        if(!files) return {} //we will add if statement,if not of files,so when we don't have this files then simply add return,& return the empty object{}
        return detectDependencies(files || {})//& in this function simply add the return,& provide a function that is detectDependencies()
        //& import it from sandpackUtils.js & now in this detectDependencies(),we will simply add the liveFiles
      },[files])//& then add dependency arr[],in this arr we will add the liveFiles

  return (
    <div className='h-screen w-screen bg-white overflow-hidden'> {/*next we have to add the sandpack provider*/}
    {/*& in this one we will add the key{} first,so the key will be our project._id,then we have to add the template,so just
     add template,in the template we will add react,then we have to add the files,so just add the files,so we have added the
     files{} property,& after this files we will add the custom setup,so we have added custom setup,then we will provide the
     options,so just add options,after this options we will provide the theme,now let's me add these details one by one*/}
     {/*in this div let's add the SandpackProvider*/}
      <SandpackProvider template='react' 
      files={sandpackFiles}//for this files property let's create a variable that is sandpackFiles,& provide(add) the sandpackFiles here 
      customSetup={{dependencies}} //after that we have to add the customSetup,(for this customSetup,we will add the dependencies)
      options={{//after that here we have the options,so in this options, we will add the curly braces{},
        externalResources: [ //& add the first property,that is externalResources,so in this externalResources just add the arr[] & here we will add the first value that will be tailwind cdn,after that add comma & provide the cdn for font awesome
            "https://cdn.tailwindcss.com",
            "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css"
        ],  //then we will add comma, & next property is log level,that will be 0
        logLevel: 0,
      }}//after that we have to display our preview in full screen,so here we will add the className property,
      className="h-full w-full"
    >
      {/*now after adding it let's come here inside the SandpackProvider, so in this SandpackProvider we have to add the
      SandpackErrorMonitor ,so we have to create that*/}
      <SandpackErrorMonitor onErrorChange={setShowErrorOverlay}/>
      <SandpackLayout className='h-full w-full border-none! bg-transparent!'>
        {/*& in this one we have to add our preview,& simply add the SandpackPreview  component*/}
        <SandpackPreview showNavigator={false} 
        showRefreshButton={false} 
        showOpenInCodeSandbox={false} 
        showSandpackErrorOverlay={showErrorOverlay}
        className='h-full w-full '
        />
      </SandpackLayout>

      
  </SandpackProvider>
      
    </div>
  )
}

export default FullPagePreview

//so we have created our component called FullPagePreview, now let's mount this component in our pages(so first we will come to the publish page)
