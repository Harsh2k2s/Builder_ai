import React, { useEffect } from 'react'
import { useAppContext } from '../context/AppContext'
import PromptInput from '../components/PromptInput';
import { homeTags } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { ArrowRightIcon, ClockIcon, TrashIcon } from 'lucide-react';
import moment from "moment";//& provide(import) moment from the moment package

const HomePage = () => {
  const navigate=useNavigate()//so let's add the navigate also, from useNavigate()

  //so before this return we will provide the user's data, so import useAppContext & from this useAppContext we can access the user(all details of user)
  const {user, projects, loadingProjects, generatingProject,loadProjects,handleGenerate, handleDelete,logout}=useAppContext();
  //so now we have the user data here [so from this useAppContext we will get the user after that let's get add the projects,then get add loadingProjects]

  useEffect(()=>{//to display the project, we have to load the project first,so we have to call that function loadProjects() to dispaly the project(or no. of projects or projects details)
    loadProjects()//so here in the HomePage,just add the useEffect(),in this useEffect add the arrow function()=>{}
  },[loadProjects])//& add a dependency arr[],in the dependency array we will provide the loadProjects,& in the function simply call the loadProjects()

  return (
    <div className="h-screen overflow-y-scroll text-white font-sans bg-[url('/bg-img.png')] bg-cover bg-center bg-no-repeat">
      {/*Nav (we have to ctreate the navigation bar*/}
      <nav className='sticky top-0 z-10 flex items-center justify-between px-6 py-4'>
        <div className='flex items-center gap-2'> {/*next we will add one div where we have to add the logo (and in this div we will add the flex layout)*/}
          <img src='/logo.svg' alt='logo' className='size-6'/> {/*then we will insert the logo & text(for the logo we will use the img tag, in this src simply provide the path of the logo file or image[/logo.svg => bcoz it is availiable in the public folder]) (in the alt tag we can simply add the text calleed logo) */}
          <span className='text-xl font-semibold tracking-tight'>BuilderAI</span> {/*next we have to add the branch text, so we will add the text in span tag & the text will be BuilderAI */}
          {/*now we have to add the user's name (so first we need the user data from the context)*/}
        </div>{/*now after this div that contains the brand logo & text, we will create another div  */}
        <div className='flex items-center gap-4 text-sm font-medium text-zinc-300'> {/*so this div will display the user's name & with that we will add one logout button(so let's add some classes to align the button & text)*/}
          <span>{user?.name}</span> {/*then we will insert the text in a span tag(so it will be user.name) */}
          <button onClick={logout} className='py-1.5 px-3 border border-white/20 text-white hover:bg-white/10 text-xs rounded-md cursor-pointer bg-transparent'> 
            Sign out
          </button> {/*next we have to add one button, that will be logout button (& add the button text called Sign out)*/} 
        </div>
      </nav>


      {/*Hero section */}

      {/*now after that we have to add the hero section (where we will add the welcome message,some promo text,we will add some description,& then we will add the input field) */}
      <div className='flex-1 flex flex-col items-center justify-center px-6 pb-20 mt-8 xl:mt-28'> {/*& here simply provide the div,& in this div we have to provide some tailwind classes */}
        <div className='w-full max-w-2xl flex flex-col items-center'>{/*& within this div,we will add another div */}
          {/*Promo Badge*/}
          <div className='flex items-center gap-2 p-1.5 pr-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[13px] text-white/90'> {/*so, let's add one div for this promo Badge(in this div we will add the span tag) */}
            <span className='px-3 py-1 text-[11px] bg-red-700 rounded-full font-medium tracking-wider'>PROMO</span> {/*in this span we will add the text called promo */}
            <span>Create your first project for free.</span> {/*after that we will add the another span, & here we will add the text called "create your firdt project for free" */}
          </div>
          {/* Tiltle */}
          <h1 className='text-center text-4xl md:text-6xl font-medium mt-4 max-w-2xl text-white'>
            Let's build your app together
          </h1>
          {/*after this title, we have to add the description also(so we will insert the description in p tag) */}
          <p className='text-center text-sm md:text-base max-w-xl mt-4 text-white/65 leading-relaxed'>
            Describe your idea and watch AI design, structure and launch your website instantly. No coding required.
          </p>
          
          {/*prompt input with glassmorphic variant */}

          {/*after that we have to add one input field(& we will wrap this input field inside a div)  */}
          <div className='w-full mt-6'> {/*inside this div we will create the input field */}
            {/*here instead of simply adding input field,let me create a seperate component(PromptInput.jsx) [bcoz in this one we will add different icons also,so let's build PromptInput] */}
            {/*onSubmit={handleGenerate} in promptInput => it will generate a new project   [& in this loading just add generatingProject, so when the generatingProject is true then the loading will be true] */}
            {/*when we enter the prompt & submit this form, it will execute this handleGenerate function */}
            <PromptInput
            onSubmit={handleGenerate}
            loading={generatingProject}
            placeholder='Create a portfolio website...'
            variant='glass'
            autoFocus
            /> {/*& within this div, let's add our component that is PromptInput,& in this PromptInput we will add onSubmit 
            & in this onSubmit we have to add one function(so let's provide the empty arrow function in this onSubmit),after
             that we will add the loading,in this loading we have to add the state that is generating prompt(in this loading
            let's provide false),then it will be loading,after that we have to add the placeholder,so let's 
            add the placeholder text(called "Create a portfolio website"), then we have to add the variant,let's add the
            variant here,& in the variant we will add class,next we will add autoFocus */}
          </div>{/*after closing of this div, that is for the input area or textarea for generating prompt */}

          {/*now just below this(of textarea), we have to display the list of projects, but before that we have to add some tags also*/}

          {/*Scrolling Marquee tags: */}
          <div className='masked-marquee w-full mt-4 max-w-2xl overflow-hidden py-1'> {/*let's add one div here*/}
              <div className='animate-marquee'> {/*then we will add another div */}
                {/*now we have to display our list of tags, so just add the curly braces{} & get homeTags (from assets) */}
                {homeTags.map((tag,i)=>(//now we will add homeTags.map(),It is an array so we can use the map method,& then we will add the arrow function()=>(),& here we will get individual tag & index(i)
                  <button key={i}
                  onClick={()=>handleGenerate(tag)}
                  disabled={generatingProject}
                  className='px-4 py-1.5 border rounded-full text-sm text-white bg-white/10 border-white/25 hover:bg-white/20 transition cursor-pointer shrink-0 font-medium'
                  > {/*& return a button(so just add the button tag,now in this button provide the key property first,let's add the key it will be our index(i)) */}
                    {tag}  {/*& button text will be our tag */}
                  </button>
                ))}
              </div>{/*next we will add the onClick(),so on this onClick property simply add arrow function
              & provide handleGenerate(),& in this handleGenerate we have to provide the prompts,so the prompt will be our tag,
              next we will add the disabled,so in this disabled add generatingProject,then it will be disabled, then we will
               add the className property for this button,so here we have list of tags which are scrolling horizontally*/}
          </div>

          {/*now we have to display all the projects here */}

          {/*All Projects*/}
          {!loadingProjects && projects.length>0 && (//let's add the curly braces{},& we will add not of loadingProjects &
          //when the projects.length>0, it means we have the projects available then only we will display the project here,so we will add & operator and this parenthesis()
            <div className='mt-12 w-full'> {/*in this parenthesis(), simply add a div to display our projects*/}

              <div className='flex items-center justify-between pb-3 mb-3 border-b border-white/10'>{/*here we have to add 
                one title & in the right side we will display the number of projects,so let's create on div, here we will 
                provide the classes that will be flex layout,to align the title and number of projects side by side */}
                <p className='text-xs font-medium uppercase text-zinc-100 tracking-widest'>All Projects</p> {/*so just add p tag for the title */}
                <span className='text-xs text-zinc-100 font-normal'>{/*then we will add the no. of projects in the span tag in right side*/}
                  {projects.length} {projects.length === 1 ? "project" : 'projects'} {/*& in this span just add the projects.length, after that we have to add the text like project or projects,if project length is 1 then project otherwise projects in text */}
                </span>
              </div>

              {/*after that we have to display the list of projects,   (so after this div, here we will add a div) */}
              <div className='space-y-2 max-h-[80vh] overflow-y-auto pr-1'> {/*now use the curly braces{} & provide the projects*/}
                {projects.map((p)=>(//& do projects.map(),& get the individual project(p) in this parameter of the arrow function ()=>{} & add the parenthesis(), so it will directly return this div
                  <div  key={p._id} className='bg-white/5 border border-white/10 rounded-lg px-4 py-3 flex items-center justify-between group hover:border-white/20 hover:bg-white/10 cursor-pointer backdrop-blur-md transition-all' //now for this div we have to add the key={} property,& in the key let's add p._id then we will add the classes
                    onClick={()=>navigate(`/builder/${p._id}`)}>{/*& next we add onClick() property here,in 
                    this onClick we will add the arrow function()=> & provide the navigate() function,& in this
                    navigate function we can provide our path that will open the project page(so, just add
                    `/builder/${p._id}`) =>uss individual project(p) ka id,path me hoga, so it will open this path*/}
                    <div> {/* now within this div we have to add a div again */}
                      {/*now create a p tag here, in this p tag we will add the name,so just add p.name in {} */}
                      <p className='flex-1 min-w-0'>{p.name}</p>
                      {/*next we will create a div,just after this p tag,here we have to add the date,time & clock icon. so just add these classes & then provide the span tag */}
                      <div className='flex items-center gap-3 mt-0.5'>{/*so in this first div,we will add the project(p) name,& then we will add the updated time-date,then we will add the version & then we will create the another div,so this is the 2nd div & in this one we will add some action */}
                        <span className='text-xs text-zinc-300 flex items-center gap-1'>{/*in this span tag we will add clock icon,& for this icon set size=10 */}
                          <ClockIcon size={10}/>
                          {moment(p.updatedAt || p.createdAt).fromNow()} {/*& after that we have to display the time, so just add p.updatedAt or(||) p.createdAt */}
                          {/*& instead of simply adding this p.updatedAt & p.createdAt here we can use moment(),& in this moment function let's provide this one p.updatedAt || p.createdAt, & at the end we will add .fromNow() => now it's displaying the data like: 3 hours ago, 1 day ago[date-time]*/}
                        </span>
                        <span className='text-xs text-white/60 font-medium'>v{p.version}</span>{/*& after this span we will create another span tag*/}
                        {/*in this we will add the v for version & just add p.version in {},now for this version we will add the classes like this */}
                      </div>
                    </div>{/*so this is the 2nd div,in this div we will add some action buttons, */}
                    {/*see here we have All Projects,& now you can see the project name,& below that we have
                    the version(v1) & here we have the time(so now update the date-time format for that we will use the moment() package*/}

                    {/*now we have to display the action buttons,so come here in this another div(so in this div again we have to add the flex layout*/}
                    <div className='flex items-center gap-2'>{/*then add a button(so we will add the button tag) */}
                      <button
                      onClick={(e)=>{
                        e.stopPropagation();//here just add e.stopPropagation()
                        handleDelete(p._id);//& provide the handleDelete() function,in this handleDelete we have to provide the project id(p._id =>uss individual project ka id)
                      }}//so in the right side we have the arrow icon,when we click it,it will change the 
                      //route(it will open the builder page,where we can update this project & if i hover it 
                      //here you can see we have the trash icon or delete icon so we can delete this project)
                      className='p-1.5 rounded-md text-zinc-200 hover:text-red-400 hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity'
                      >{/*next we will add the onClick property for this button,so just add the onClick={} & in this onClick
                      add the arrow function()=>{},& provide the event(e) in the parameter*/}
                          <TrashIcon size={14}/> {/*& here for button text instead of simple text,here we will add the trashIcon,imported from lucide-react  */}
                      </button>
                      {/*after this button we have to add ArrowRightIcon,& in this ArrowRightIcon set the size 14*/}
                      <ArrowRightIcon size={14} className='text-zinc-200 group-hover:text-white'/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}{/*now it should display, text => all projects & no. of projects(in the right side) */} 

        </div>
      </div>
    </div>
  )
}

export default HomePage

//so here in this promptInput we have one textarea & we have one upload icon(using that we can upload the files),& here we 
// have the mic icon, & this is the submit icon(means arrow right icon is a sumbit icon)


//now if i change it to true( let's add loading state true) then here we have the loading animation then instead of the
//arrow right icon (so this field will be disabled,we cannot type here) & if i make it false to loading then this input field
//is already focused & we can type anything

//next we have to display the list of projects,for that we will create our project data in the context that we can share in
//different components & we will also create our functions that will be this onSubmit function in our context(so let's comeback to AppContext.jsx, in this AppContext.jsx we will create some state first)

