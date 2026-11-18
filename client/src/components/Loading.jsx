import {Loader2Icon} from 'lucide-react'

const Loading = () => {
  return ( //so we will add the className property and provide the tailwind classes like height-screen & flex items-center
    <div role="status" aria-label='Loading' className='h-screen flex items-center justify-center bg-white' >
      <Loader2Icon size={26} className='animate-spin text-zinc-950'/> {/*within this div we will add one icon(Loader icon, (imported) from lucide-react) */}
    </div>
  )
}

export default Loading//we have exported this loading from here, so we can access this loading component in any file


//for loading state(of user), we create this Loading component(page)

// if the user is availiable in this case we will open the Home page or builder page (& if the user is 
//loading in this case we will display the loading animation for that we have to create one loading component also)





//now after that we have to enable the context in entire application. Then only we can use the context data anywhere
//so let's come in the main.jsx
