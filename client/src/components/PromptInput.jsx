import { ArrowRightIcon, CloudUploadIcon, Loader2Icon, MicIcon } from 'lucide-react'//from this lucide-react get the CloudUploadIcon (or import CloudUploadIcon from lucide-react)
import React, { useEffect, useRef, useState } from 'react'
//in this PromptInput we will get some data as props

//& in this one(PromptInput) we will destructure the props. so just add {} & here we will get onSubmit, after that we will
//get the loading, so let's add the loading false,then we will get placeholder so i will provide the placeholder here, & then provide large-false,then we will get autoFocus it will be false,& then variant it will be default
const PromptInput = ({onSubmit, loading=false, placeholder = "Describe the website you want to build...", large=false, 
autoFocus=false, variant="default"}) => {

  //now in this one just create some states (so we will create the state called value & setter function name is setValue)
  const [value,setValue]=useState("")//& initialise this state(value) wwith empty string("")  [so this will be the input field value]
  //after that we will add the reference of the element(so just add const textareaRef equal to useRef & import the useRef from react & initialise it using null)
  const textareaRef=useRef(null)//& initialise it using null

  //now in this component we have to add the functionality, so that when we load the component then the input field will be 
  //autofocused. for that here let's add one useEffect
  useEffect(()=>{//so it will execute this arrow function every time when you load the component(so we have added the useEffect arrow function)
    if(autoFocus && textareaRef.current){//now in this function,simply add if statement(if autoFocus is true & textareaRef.current)
        textareaRef.current.focus();//in this case let's add the textareaRef.current.focus(),so it will automatically focus 
        //this input field when we load this component or our HomePage
    }
  },[autoFocus])//& provide the depency arr[] here,& in this dependency arr[] we will add the autoFocus,
  //after creating this component, let me mount it in our HomePage

  //here we will add const handleSubmit(function)
  const handleSubmit=(e)=>{//handleSubmit equal to arrow function()=>{},& in this one also we get the event(e) as parameter
    if(e) e.preventDefault()//& provide if statement[if (e) in that case we will add e.preventDefault()]
        const trimmed=value.trim()//after that we will add const trimmed equal to our value.trim(),so it will remove the 
        //extra space from the begining & end of the value that is written in the input field
        if(!trimmed || loading) return;//after that we will add another if statement(& let's add if not of trimmed or loading then simply add return)
        onSubmit(trimmed)//then we will add onSubmit & in this onSubmit provide the trimmed data
        setValue("")//& after that we will use setter function(setValue) & we will clear the value like this using the empty string
  }
  //& let's call this function(handleSubmit) here in the handleKeyDown

  //so let's add a function here(handleKeyDown)
  const handleKeyDown=(e)=>{//handleKeyDown(function) equal to arrow function ()=>{} & get the event(e) [& after that we will add the if statement]
    if(e.key === "Enter" && !e.shiftKey){//if e.key equal to Enter & not of e.siftKey (in this case simply add e.preventDefault() )
        e.preventDefault()
        handleSubmit()//call this function(handleSubmit)
    }//& after that we have to submit the data (for that we will create one another function handleSubmit)
  }
  //this layout will be displayed when we will provide the variant glass(& if the variant is not equal to glass it means the
  //variant is default then we display another UI)
  if(variant==="glass"){//let's add this function(handleSubmit) in the form also
    return(//so here in the form provide the onSubmit & in this onSubmit we can provide the handleSubmit function
        <form onSubmit={handleSubmit} className='max-w-2xl w-full bg-white/10 backdrop-blur-xl rounded-xl ring-1 ring-white/25 focus-within:ring-2
        focus-within:ring-white/30 overflow-hidden mt-6 transition'>
            {/*now first we have to add one textarea */}
            <textarea ref={textareaRef} value={value} onChange={(e)=>setValue(e.target.value)} onKeyDown={handleKeyDown}
             placeholder={placeholder} disabled={loading} rows={3} className='w-full p-4 pb-2 resize-none 
             placeholder:text-white/60 outline-none bg-transparent text-white text-base'/>
            {/*so let's add the textarea tag,now in this textarea we will provide the reference,so provide ref & it will be 
            textareaRef,now after that we have to add the value & provide the value state,then we will add the onChange,so
            we will provide the onChange property,in this onChange property add one arrow function with the event(e) in the 
            parameter & then use setter function setValue & just add the e.target.value,now after that here we will add 
            onKeyDown, in this onKeyDown we will add one function that will created before this return(in this onKeyDown we
            can add handleKeyDown), next we can add the placeholder(so we can simply provide the placeholder that we are 
            getting from props,so just add {placeholder}, after that we add disabled property,so this field will be disabled
            when the loading is true,so just add the {loading}, after that let's add rows,so provide the rows 3,& then 
            provide some classes for this teaxtarea*/}

            {/*after this textarea we will add a div */}
            <div className='flex items-center justify-between pb-3 px-3 gap-2'> {/*in this div we will add the flex layout to align the content */}
                <label htmlFor='file' className='border border-white/20 text-white/80 hover:text-white hover:border-white/30
                p-1.5 rounded-md cursor-pointer flex items-center justify-center'>
                    <input type='file' id='file' hidden/> {/*& within this label add the input (for input field for this label) [let me add the type=>"file",so that we can upload a file here] [& provide the id,& in the id provide this file that is availiable in the htmlFor] [after that add the property hidden,so it will be hidden]*/}
                    <CloudUploadIcon size={18}/> {/*next we have to add the icon here(so, just add CloudUploadIcon & import this icon from lucide react) */}
                    {/*below the input field,we have added one uploadIcon, using that we can upload the files*/}
                </label> {/*then we will add the label tag,(in this label we have htmlFor='',in this we will add the file & add some classes )*/}

                {/*after that we have to add the another icon using that we can add the voice,so we will add the mic icon & 
                with that we will also add one icon like arrow right icon to submit this form(so just after this label we will create one div)*/}
                <div className='flex items-center justify-end gap-2'> {/*so this div will be in right side(so in the right side we will add one mic icon & one submit icon that is the arrow icon) */}
                    <button type='button' className='flex items-center justify-center p-1 text-white/70 hover:text-white cursor-pointer'>
                        <MicIcon size={18}/> {/*in the button we will add the mic icon(from lucide-react) & se the size of this mic icon button*/}
                    </button>

                    <button type='submit' //& after that we have to add the disabled property also(so it will disabled when not of value.trim() means we cannot submit it when the value is not available,or when the loading is true, in this case this button will be disabled)
                    disabled={!value.trim() || loading}
                    className='flex items-center justify-center p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700 disabled:opacity-40 cursor-pointer'>
                        {loading ? <Loader2Icon size={18} className='animate-spin'/> : <ArrowRightIcon size={18}/>} {/*& in this button we have to add the icon based on the loading status*/}
                        {/*provide the curly braces{} & here let's add the loading, so we will check if the loading is true in this case we have
                        to add the loaded icon,so provide the Loader2Icon from the lucide-react icon & else we will add the ArrowRightIcon*/}
                    </button>
                </div>
            </div>
        </form>
    )
  }
  //if the variant is not equal to glass it means the variant is default then we display another UI,for that let's come in 
  //the default return (in this default return statement for this div we will add the classes)
  return (//now we add the dynamic class here, so just add the curly braces & `` & in these `` we will add these fixed classes
    <div className={`bg-white boder border-zinc-200 rounded-xl flex items-end gap-2 focus-within:ring-1 focus-within:ring-zinc-300
    transition ${large ? "p-4" : "p-3"}`}>
      {/*& after that here also we have to add the text area */}
      <textarea ref={textareaRef} value={value} onChange={(e)=>setValue(e.target.value)} onKeyDown={handleKeyDown}
        placeholder={placeholder} disabled={loading} rows={large ? 5 : 1} className={`flex-1 bg-transparent border-none
        outline-none resize-none text-zinc-900 placeholder:text-zinc-400 ${large ? "text-base" : "text-sm"}`}/>

        {/*after that we have to add a button (so just add the button tag,& in this button tag we will add curly braces{} loading)*/}
        <button  
         onClick={()=>handleSubmit()}
         disabled={!value.trim() || loading}
         className='inline-flex items-center justify-center bg-zinc-950 text-white hover:bg-zinc-800 disabled:opacity-40 
         cursor-pointer rounded-full shrink-0'
         style={{
            width: large ? 36 : 24,
            height: large ? 36 : 24
         }}> {/*now add onClick property on this button,so in this button we will add onClick,& simply add the arrow function,
         & provide handleSubmit(),after that we will add disabled,in this disabled we will add not of value.trim() or loading,
         now in this button provide some classes also,after that we will add some custom styles */}
            {loading ? <Loader2Icon size={large ? 20 : 15} className='animate-spin'/> : <ArrowRightIcon size={large ? 20 : 15}/>}
        </button> {/*if the loading is false then we will add the RightArrowIcon,so we can submit this data using the input field, so just add else statement provide arrow right icon */}
    </div>
  )
}

export default PromptInput

//so here we have one textarea & we have one upload icon(using that we can upload the files),& here we have the mic icon, &
//this is the submit icon(means arrow right icon is a sumbit icon)
