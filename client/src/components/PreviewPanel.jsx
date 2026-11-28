import React, {useEffect, useMemo, useRef, useState } from 'react'
import {SandpackCodeEditor, SandpackLayout, SandpackPreview, SandpackProvider,useSandpack} from "@codesandbox/sandpack-react" //so here let's add(import) it & from here we will get the SandpackProvider
import { detectDependencies } from '../utils/sandpackUtils';
import SandpackErrorMonitor from './SandpackErrorMonitor';
import { useAppContext } from '../context/AppContext';

function SandpackActiveFileSync({ activeFile }) {
  const { sandpack } = useSandpack();
  const appliedFileRef = useRef(null);
  const hasFile = Boolean(activeFile && sandpack.files[activeFile]);

  useEffect(() => {
    if (!activeFile || !hasFile){
      appliedFileRef.current = null;
      return;
    }
    if (appliedFileRef.current === activeFile) return;
    appliedFileRef.current = activeFile;
    if (sandpack.activeFile !== activeFile) {
      sandpack.setActiveFile(activeFile);
    }
  }, [activeFile, hasFile, sandpack]);

  return null;
}

//Watches for file edits inside Sandpack editor and saves changes to DB & live state
function SandpackFileWatcher({onLiveFilesChange}){//so here we will add the function name SandpackFileWatcher,here we will get the parameter,so just add onLiveFilesChange
    const {sandpack}=useSandpack();//now in this one just add const sandpack equal to useSandpack() [& import it]
    const {files}=sandpack; //& after that let's add const files,it will be sandpack
    const {activeProject,updateProjectFiles}=useAppContext(); //now we will add const activeProject & updatedProjectFiles,& let's get it from the useAppContext

    const activeProjectRef=useRef(activeProject);
    const onLiveFilesChangeRef = useRef(onLiveFilesChange);
    const updateProjectFilesRef = useRef(updateProjectFiles);
    const lastProcessedFilesRef = useRef(null);

    useEffect(()=>{
      activeProjectRef.current=activeProject;
      onLiveFilesChangeRef.current = onLiveFilesChange;
      updateProjectFilesRef.current = updateProjectFiles;
    })

    useEffect(()=>{
      if (lastProcessedFilesRef.current === files) return;
      lastProcessedFilesRef.current = files;
      const project=activeProjectRef.current;
      if(!project || !project.files) return;
      const updatedFiles={};
      let hasChanges=false;

      for(const [path,fileObj] of Object.entries(files)){
        const fileCode=fileObj.code;
        updatedFiles[path]=fileCode;
        const originalContent=typeof project.files[path] === "string" ? project.files[path] : project.files[path]?.content;
        if(originalContent !== undefined && originalContent !== fileCode ){
          hasChanges=true;
        }
      }
      //Sync live files to parent
      onLiveFilesChangeRef.current(updatedFiles)
      if(hasChanges){
        updateProjectFilesRef.current(updatedFiles)
      }
    },[files])
    return null;
}

//here we will destructure some props(in this PreviewPanel component),so here we will get the project,activeFile,showCode in the props,so provide these props
const PreviewPanel = ({project,activeFile,showCode}) => {
  //after that before this return let's add const showErrorOverlay,setShowErrorOverlay equal to useState(),& let's initialise it using true
  const [showErrorOverlay,setShowErrorOverlay]=useState(true);//after that let me add some comment,so we have added the comment here
  //keep the local state of files that updates as user types:   [so when the user types,it updates the local state]
  const [liveFiles,setLiveFiles]=useState(project.files || {});//so here we will add const liveFiles,setLiveFiles equal to useState & provide the project.files
  //after that we will add another state,so just add const prevProjectKey & setter function name is setPrevProjectKey is equal
  //to useState(),& in this one just add the `` & provide ${} and insert the projet._id then dash(-) let's add ${} project.version
  const [prevProjectKey,setPrevProjectKey]=useState(`${project._id}-${project.version}`)

  //after that we will add another variable,just add currentKey equal to `` & provide this ${project._id}-${project.version}
  const currentKey = `${project._id}-${project.version}`;
  if(prevProjectKey !== currentKey){//after that we will add if statement,if prevProjectKey not equal to currentKey
    setPrevProjectKey(currentKey);//in this case just use setPrevProjectKey(), & insert the currentKey
    setLiveFiles(project.files || {});//then we will add setLiveFiles(), & provide the project.files
  }
  //after that let's come here in this return

  const handleLiveFileChange=(newFiles)=>{
    setLiveFiles((prev)=>{
      const prevKeys = Object.keys(prev);
      const nextKeys = Object.keys(newFiles);
      if (prevKeys.length !== nextKeys.length) return newFiles;
      for(const [p, code] of Object.entries(newFiles)){
        if(prev[p] !== code){
          return newFiles;
        }
      }
      return prev;
    })
  }

  //Convert liveFiles to Sandpack format:
  //before this return just add const sandpackFiles equal to useMemo(),in this useMemo add the arrow function()=>{},
  const sandpackFiles=useMemo(()=>{//after that in this arrow function,just add const spFiles equal to {} blank arr
    const spFiles={};//then we will add for of (in this for of, we will add const then we will add the arr[] path & content,
    //of Object.entries(),then add liveFiles)
    for(const [path,content] of Object.entries(liveFiles || {})){//after that just add const fileCode equal to typeof content equal to string
        const fileCode=typeof content === "string" ? content : content?.content || "";//so if it is equal to string,in this case we will add the content,else we will add content.content or(||) we will add empty string ""
        spFiles[path]={//after that we will add spFiles[],& add path equal to & provide the code: it will be fileCode,then add 
            code: fileCode,
        }
    }//after that here let's add return, in this return we will simply add the spFiles(sandpackFiles)
    return spFiles;
  },[liveFiles])//& then we will add the dependency arr[],in this arr add liveFiles,& activeFile(so we have liveFiles & activeFile)


  //(for this customSetup,we will add the dependencies)
  //Detect dependencies from import statements using liveFiles
  const dependencies=useMemo(()=>{//so here just add const dependencies equal to useMemo(),& in this useMemo let's add the arrow function()=>{}
    return detectDependencies(liveFiles || {})//& in this function simply add the return,& provide a function that is detectDependencies()
    //& import it from sandpackUtils.js & now in this detectDependencies(),we will simply add the liveFiles
  },[liveFiles])//& then add dependency arr[],in this arr we will add the liveFiles

  const customSetup = useMemo(() => ({ dependencies }), [dependencies]);

  return (//in this return we have a div,so in this div we will set the width & height
    <div className='h-full w-full'> {/*next we have to add the sandpack provider*/}
    {/*& in this one we will add the key{} first,so the key will be our project._id,then we have to add the template,so just
     add template,in the template we will add react,then we have to add the files,so just add the files,so we have added the
     files{} property,& after this files we will add the custom setup,so we have added custom setup,then we will provide the
     options,so just add options,after this options we will provide the theme,now let's me add these details one by one*/}
     {/*in this div let's add the SandpackProvider*/}
      <SandpackProvider key={project._id} template='react' 
      files={sandpackFiles}//for this files property let's create a variable that is sandpackFiles,& provide(add) the sandpackFiles here 
      customSetup={customSetup} //after that we have to add the customSetup,(for this customSetup,we will add the dependencies)
      options={{//after that here we have the options,so in this options, we will add the curly braces{},
        externalResources: [ //& add the first property,that is externalResources,so in this externalResources just add the arr[] & here we will add the first value that will be tailwind cdn,after that add comma & provide the cdn for font awesome
            "https://cdn.tailwindcss.com",
            "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css"
        ], //then we will add comma here, & provide the next property that is classes,in this classes let's add sandpack wrapper it will be andpack wrapper,after that let's add sandpack layout,& then sandpack preview
        classes: {
            "sp-wrapper": "sp-wrapper",
            "sp-layout": "sp-layout",
            "sp-preview": "sp-preview"
        }, //then we will add comma, & next property is log level,that will be 0
        logLevel: 0,
      }}
      theme={{//now we have theme here,in this theme we will add the curly braces{},& for this theme we have to provide the color & font,so just add the color,& object{},& then comma & provide the font & object{},now here we can add multiple colors & the name, 
        colors: {
            surface1: "#ffffff",
            surface2: "#f4f4f5",
            surface3: "#e4e4e7",
            clickable: "#71717a",
            base: "#09090b",
            disabled: "#a1a1aa",
            hover: "#18181b",
            error: "#ef4444",
            errorSurface: "#fef2f2"
        },
        font: { //& then we will add the font here,in this font let me provide body,mono,size & lineHeight
            body: "'Urbanist', system-ui, -apple-system, sans-serif",
            mono: "'Geist Mono', ui-monospace, monospace",
            size: "13px",
            lineHeight: "1.6"
        }
      }}
    >
      {/*now after adding it let's come here inside the SandpackProvider, so in this SandpackProvider we have to add the
      sandpackFile watcher,so we have to create that*/}
      <SandpackActiveFileSync activeFile={activeFile}/>
      <SandpackFileWatcher onLiveFilesChange={handleLiveFileChange}/>
      <SandpackErrorMonitor onErrorChange={setShowErrorOverlay}/>
      <SandpackLayout
      style={{
        height: "100%",
        border: "none",
        borderRadius: 0,
        background: 'transparent'
      }}>
        {showCode && (
          <SandpackCodeEditor showTabs showLineNumbers showInlineErrors wrapContent style={{height: "100%", flex: 1,minWidth: 0}}/>
        )}

        <SandpackPreview showNavigator={false} showRefreshButton showOpenInCodeSandbox={false} showSandpackErrorOverlay={showErrorOverlay}
        style={{height: "100%", flex: showCode ? 1 : 2, minWidth: 0}}/>
      </SandpackLayout>

      
  </SandpackProvider>
      
    </div>
  )
}

export default PreviewPanel


//so we will create a seperate component for our preview panel(that will be displayed in the right side,when we can click on any file)