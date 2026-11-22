import React from 'react'

const LoginLeft = () => {
  return ( //we will add some classes,just provide these tailwind classes & in this one you can see we have added the background,in the Background we have added the url & /bg-img.png that is availiable in our public folder
    <div className='hidden lg:flex lg:w-2/5 bg-[url("/bg-img.png")] bg-cover bg-center bg-no-repeat flex-col justify-between p-12 shrink-0 select-none'>
      <div className='flex items-center gap-3'> {/*now within this div, we have to add the first div (so here in 1st div we have to add one brand logo & add some text) */}
        <img src="/logo.svg" alt="Logo" className='size-9.5'/>  {/* src="logo.svg" => bcoz it(logo.svg) is availiable in our public folder*/}
        <span className='text-4xl font-medium text-white'>Builder AI</span> {/*then we have to add one text in a span tag, so, the text is Bilder AI */}
        {/*now we have added the logo then website title and other description*/}
      </div>
      <div> {/*& after that we will add the 2nd div (so in 2nd div we have to add some text & ) */}
        <h2 className='text-3xl text-white font-medium leading-snug mb-3 tracking-tight'>Build your presence on web</h2>
        <p className='text-zinc-300'>
          Describe what you need, preview instantly, and customize your site in real-time. React with clean
          JSX, verified layouts, and instant code exports. 
        </p>
        <p className='text-zinc-300 text-sm mt-12'>Copyright {new Date().getFullYear()} BuilderAI</p>  {/*so we have added the copyright message in p tag with add the year */}
      </div>
    </div>
  )
}

export default LoginLeft
//after that we have to mount this component in AuthPge.jsx[humein is component ko screen (webpage/DOM) par dikhana (render karna) hoga."]
