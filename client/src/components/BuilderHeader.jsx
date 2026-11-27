import { ArrowLeftIcon, Code2Icon, DownloadIcon, ExternalLinkIcon, EyeIcon, GlobeIcon, Loader2Icon } from 'lucide-react'
import React from 'react'

//so we have created this complete component,& now we will mount this component(BuilderHeader) on our Builder Page
const BuilderHeader = ({//& here we will destructure some data from props,so let's add curly braces{} & here we will restructure the project-name,after that version,then showCode,after that publishing,then onToggleShowCode,then onOpenPreview,then onPublish,then onDownload,then onBack,then onLogout,
    projectName,
    version,
    showCode,
    publishing,
    onToggleShowCode,
    onOpenPreview,
    onPublish,
    onDownload,
    onBack,
    onLogout,//so we will destructure these data from props
}) => {
  return (//& let's come here in the return,in this return we will use the header tag
    <header className='h-12 shrink-0 flex items-center justify-between px-3 border-b border-zinc-200 bg-white'>
        {/*now after that will create a div where we will add the back arrow icon,then we will add the logo,then project-name
        & version,so to group all these we will create a div*/}
        <div className='flex items-center gap-2'>{/*& provide the flex layout for this div(now in this div first add a button tag*/}
            {/*in this div we will insert the back arrow icon(so insert the ArrowLeftIcon from lucide-react)*/}
            <button onClick={onBack} className='p-1.5 rounded-md text-zinc-400 hover:text-zinc-950 hover:bg-zinc-100 cursor-pointer'>
                <ArrowLeftIcon size={16}/>
            </button>
            {/*after this button,we have to add our logo (to insert the logo we will use img tag*/}
            <img src='/logo.svg' alt='' className='invert size-5'/>{/*in this img src let's add /logo.svg, so this svg file is available in public folder*/}
            <span className='text-sm font-semibold truncate max-w-38 md:max-w-50'>{/*next we have to add the project-name,so insert one span tag*/}
                {projectName} {/*in this span tag,just add curly braces{} & provide the project-name*/}
            </span>
            {/*& then again add one span tag,in this span tag we have to add the version, so just add the version in curly braces{}
            & before that we will add v (so we will add some classes for this version)*/}
            <span className='text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500 font-medium'>v{version}</span>
        </div>{/*so we have added this row with the back arrow icon,logo,project-name,& version*/}

        {/*now we will create another div: (in this div provide the flex layout*/}
        <div className='flex items-center gap-1.5'>
            {/*after that here we have to add a button,in this button we will add the toggle option to display the code or hide the code,so let me provide button tag*/}
            <button onClick={onToggleShowCode}
            className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-3 border border-zinc-200 text-zinc-600 
            hover:bg-zinc-100 hover:text-zinc-900 text-xs font-medium rounded-lg cursor-pointer bg-white 
            ${showCode ? "bg-zinc-100 text-zinc-900" : ""}`}
            >{/*in this button just add the onClick() property & in this onClick provide our function that is onToggleShowCode,
                then provide the classes for this button,so we have to add the dynamic classes,so let's add {``},in this let me 
                provide the fixed tailwind classes first & then insert the dynamic classes using ${},& just use the showCode 
                state,if it is true then provide background & text-color & we will add the empty string ""*/}

                {/*in this button tag,we will use the turnary operator,so just add the showCode state*/}
                {showCode ? ( //if it(this state showCode) is true,then we will add the parenthesis(),& fragment<></>
                    <>
                        <EyeIcon size={13}/> Preview {/*& within this div just add the EyeIcon & after this icon we have to add text also(i.e. Preview),& add the size of this EyeIcon equal to 13*/}
                    </>
                ):( 
                    <>
                        <Code2Icon size={13}/> Code {/*here we will add the Code2Icon,& here we will add the text called Code*/}
                    </>
                
                )}{/*so here we will add colon(:) & another parenthesis()*/}
            </button>{/*so we have added one button for the toggle code view*/}
            {/*in this right side,we have the button for code,that will toggle the state*/}

            {/*next we will add the another button,using that we can display the preview*/}
            <button onClick={onOpenPreview} 
            className='inline-flex items-center justify-center gap-1.5 py-1.5 px-3 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 text-xs font-medium rounded-lg cursor-pointer bg-white'
            >{/*in this button we will add onClick() property,in this onClick just add onOpenPreview,then add the classes for this button*/}
                <ExternalLinkIcon size={13}/> Open Preview {/*now here we have to add the icon(ExternalLinkIcon),& after this icon just add the text also(i.e. Open Preview)*/}
            </button>
            {/*so we have added the button for Open Preview*/}

            {/*now we will add the next button(in this button we will add onClick(),& simply add onPublish in this onClick property*/}
            {/*after that we will add disabled,so this button will be disabled when the publishing is true,so just add publishing in {} for disabled property,then we will add the classes for this button using className property*/}
            <button onClick={onPublish} disabled={publishing}
            className='inline-flex items-center justify-center gap-1.5 py-1.5 px-3 border border-zinc-200 text-zinc-600 
            hover:bg-zinc-100 hover:text-zinc-900 text-xs font-medium rounded-lg cursor-pointer bg-white'
            >
                {publishing ? <Loader2Icon size={13} className='animate-spin'/> : <GlobeIcon size={13}/>} Publish
                {/*now here we will add {} & use the publishing state,if the publishing is true in this case we have to add
                the loading-animation,so just add the Loader2Icon(imported from lucide-react)& provide the size & animation
                using className animate-spin & if it is false then add the colon(:) & provide the GlobeIcon(from lucide-react)
                & with this icon provide the size 13,& after that add text(Publish)*/}
            </button>
            {/*so we have added the button for Publish(& if the publishing is true,it will display the loading animation,
            inside the button */}

            {/*after that we have to add the button for download(using that we can download the code)*/}
            <button onClick={onDownload}
            className='inline-flex items-center justify-center gap-1.5 py-1.5 px-3 border border-zinc-200 text-zinc-600 
            hover:bg-zinc-100 hover:text-zinc-900 text-xs font-medium rounded-lg cursor-pointer bg-white'
            >{/*in this button add onClick() property,in this onClick add onDownload, then add the className*/}
                <DownloadIcon size={13}/> Export
                {/*& after that let's add the icon,so we will add the Download icon,size will be 13 & text will be Export(name of this button)*/}
            </button>

            {/*now after that we will add last button(for logout)*/}
            {/*here we will add onClick(),& provide onLogout in this onClick property(matlab Sign out button par click karne par onLogout function chalega*/}
            <button onClick={onLogout}
            className='inline-flex items-center justify-center gap-1.5 py-1.5 px-3 border border-zinc-200 text-zinc-600 
            hover:bg-zinc-100 hover:text-zinc-900 text-xs font-medium rounded-lg cursor-pointer bg-white'
            >
                Sign out
            </button>
        </div>
    </header>
  )
}

export default BuilderHeader
