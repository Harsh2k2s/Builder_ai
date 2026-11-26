import { FileCodeIcon, FileTextIcon, FolderOpenIcon } from 'lucide-react';
import React, { useMemo } from 'react'

//we will create this function buildTree()
function buildTree(paths){//in this one we will add the paths 
    const root=[]//so in this one just create a variable with name root,it will be empty arr[]
    for(const filePath of [...paths].sort()){//then we will add the for of, so we have added for of loop,in this one we will add the 
        //const filePath of the paths.sort(),
        const parts=filePath.split("/").filter(Boolean)//then we will add const parts equal to filePath.split(),in this split
        //simply add / then we will add .filter(),& in this one provide the Boolean 
        let current=root;//then we will add the variable with let current equal to root

        //now we will add the for loop here
        for(let i=0;i<parts.length;i++){
            const name=parts[i];//here we will add const name equal to parts[] index(i)
            const isLast=i ===parts.length-1;//then we will add const isLast equal to i and is equal to parts.length-1
            const fullPath="/" + parts.slice(0, i+1).join("/");//then we will add const fullPath,it will be / + parts.slice(),then 0, i+1 then we will add .join() & provide /
            let existing=current.find((n)=>n.name===name)//now we will add let existing equal to current.find(),& create the function,with the parameter n,here we will add n.name equal to name
            if(!existing){//after that we will add if not of existing,in this case just add existing,it will be object{},where we will add the name,then we will add the path,& in the path just add fullPath,after that we will add is_directory(isDir),it will be not of isLast,then we will add children
                existing={
                    name,
                    path: fullPath,
                    isDir: !isLast,
                    children: [],
                };
                current.push(existing);//now here we will add current.push() & provide existing here
            }
            current=existing.children;//after that here we will add current is equal to existing.children
        }
    }//& finally we will add the return,& we will return the root
    return root;
}//so we have created this buildTree() function,& we are using this buildTree here below

//here just add a function called getFileIcon()
const getFileIcon=(name)=>{//now in this one provide the name,& after that let's add the if statement
    if(name.endsWith(".css")) return <FileTextIcon size={14} className='text-sky-500'/>;
    {/*if the name.endsWith(),means if the file name ends with,& provide the details like .css ,so if the file name is ending
    with .css in this case we will add the return & provide one fileIcon,so just add the FileTextIcon,so we have added FileTextIcon */}
    if(name.endsWith(".jsx") || name.endsWith(".js")) return <FileCodeIcon size={14} className='text-amber-500'/>;{/*now after
    that let's add another if statement,so just here we will add name.endsWith() .jsx or filename ends with .js,in this case we will return the another icon,so just add the FileCodeIcon & import it from lucide-react*/}
    if(name.endsWith(".json")) return <FileTextIcon size={14} className='text-emerald-500'/>;{/*if the filename ends with .json then add the FileTextIcon*/}
    return <FileTextIcon size={14} className='text-zinc-400'/>;{/*after that we will add the icon for other file type,so just add the return statement,& in this return simply add one icon that is FileTextIcon*/}
}//after that call this function(getFileIcon) in TreeItem function

//so we will create the TreeItem function,so add function TreeItem
function TreeItem({node,activeFile,onFileSelect,depth=0}){//now here we will add some parameter,so just destructure these parameters
    //so just add curly braces{} & provide the node,then we will get the activeFile,after that let's get onFileSelect,& depth,so default value will be 0 for this depth
    const isActive=node.path === activeFile;//after that just add const isActive equal to the node.path equal to activeFile

    if(node.isDir){//after that we will add if statement,if node. is directory(isDir),if it is true then we will add return()
        return( //& return a div
            <div>{/*in this one div let's create another div*/}
                {/*inside this div,we have to provide some classes,& after that here we have to add the folder icon,so let's add the folderIcon from lucide-react*/}
                <div className='flex items-center gap-2 py-1 px-2 text-xs text-zinc-400 select-none'
                 style={{paddingLeft: `${depth*12+8}px`}}>{/*now in this div we will add the style property,in this style property add the paddingLeft,in this paddingLeft let's add the `` ${}, & add the depth *12+8 then px*/}
                    <FolderOpenIcon size={14} className='text-zinc-800 opacity-60'/>{/*then we will add the span tag*/}
                    {/*in this span tag we will add, node.name in curly braces{} */}
                    <span>{node.name}</span>{/*then add the span tag,in this span tag we will add the node.name*/}
                </div>
                {/*now after that let's come here,& here we will add curly braces{},then add node.children.map(),& in this
                 map() add the arrow function ()=>(), here we will get the child in props*/}
                 {node.children.map((child)=>( 
                    <TreeItem key={child.path} node={child} activeFile={activeFile} onFileSelect={onFileSelect} depth={depth+1} />
                 ))} {/* & then we will provide this TreeItem here,in this TreeItem provide the 
                 key{} property,in this key provide child.path, then we will add the node{},in this node let's add the child,
                 after that we will add the activeFile{},so it will be activeFile,after that we will add onFileSelect{},it
                will be onFileSelect,then we will add depth{},so it will be depth+1  */}
            </div>
        )
    }
    //else,now after that simply add return(), [so if the node is a file,not a directory]
    return( //in this case we will add a button,now in this button we will add onClick={},in this onClick add the arrow function()=>
        <button onClick={()=>onFileSelect(node.path)}//& simply call onFileSelect(),& provide the node.path ,then we will add the className here in this button,so we will provide the dynamic classes
        className={`w-full flex items-center gap-2 py-1.5 px-2 text-xs transition-colors rounded-md cursor-pointer 
        ${isActive ? "bg-zinc-100 text-zinc-950 font-medium" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"}`}
        style={{paddingLeft: `${depth*12+8}px`}} 
        >{/*add the fixed classes then we will add `` ${} & provide isActive,if it is Active in this case just add the background-color,text-color,font-medium & then we will add else here we will add other colors*/}
            {getFileIcon(node.name)} {/*now within this button,we have to display the FileIcon,so let's add the getFileIcon in curly braces{} & provide the node.name in this getFileIcon(so first create getFileIcon function)*/}
            <span className='truncate'>{node.name}</span>{/*& after this fileIcon,we have to display one text,that is the 
            filename,so just add the span tag,in this span tag just add the node.name in curly braces{},then we will add
            className here,in this className we will add truncate*/}
        </button>
    )//now in this button we will add the style also,so just add the style={} property,then add {},& just add the paddingLeft,it will be depth*12+8 px 
}


//let me add the props here in this FileExplorer() function,in this props first we will get the files,after that we will get 
//the active file,& then we will get the onFileSelect function[so we will get the all files using this files props,activeFile & onFileSelect function]
const FileExplorer = ({files,activeFile,onFileSelect}) => {
    //we are using this buildTree here,& here we will get the tree
  //now after that in this function we will add const tree equal to useMemo(),imported form react & in this one let's add the arrow function()=>
  const tree=useMemo(()=>buildTree(Object.keys(files)),[files])//& let's use buildTree() function,(& we have to create this function) 
  //& here just provide the Object.keys(),in this keys() function add the files,after that add the comma & add 
  //dependency arr[],in this dependency arr provide the files
  return (//now in this one we will add a div,& for this div we will provide some tailwind classes
    <div className='py-2 overflow-y-auto hide-scrollbar'>{/*in this div,we will add one text in p tag*/}
      <p className='px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-400'>Files</p> {/*so the text will be Files*/}
      {/*& after that we have to display the tree items(for that we will create the component)*/}
      {tree.map((node)=>(//& within this div just use curly braces{},& provide the tree.map(),in this map add the arrow function ()=>
      // & return this parenthesis(),here we will get the individual node,& after that using this node,we have to display the
      //tree items,so let's add(provide) the TreeItem component here
        <TreeItem key={node.path} node={node} activeFile={activeFile} onFileSelect={onFileSelect} depth={0} />
        //in this TreeItem we will add the key{},it will be node.path,then we will add the node,it will be node,after that we 
        //will add the activeFile equal to activeFile,then onFileSelect it will be onFileSelect,
      ))}
    </div>
  )
}

export default FileExplorer


//create the FileExplorer component here


//so here you an see the file structure(in File Explorer component),here we have the folder also(we have large icon for folder),
//then we have the files,you can see different colors for different files & you can see file name extension also
//[like .js, .css, App.js & this is the folder name(component)]

//& if i click on chat it will display the chat, & if i click on file it will display the files

//& if i click on any file it will display the file in the right side,(that we have to create), so this file will become
//active file(when we click on any file) & it will be displayed in the right side,so in the right side either we can display
//the file preview or we can display the webside preview,
// 
//to display our preview panel here in the right side(come in Builder Page & here we have => preview/Code Area) 