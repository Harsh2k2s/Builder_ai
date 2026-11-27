import { BotIcon, BotMessageSquareIcon, UserIcon } from 'lucide-react';
import React, { useEffect, useRef } from 'react'
import PromptInput from './PromptInput';

//now in this one(in this component ChatPanel) we will destructure some props[so we will get the messages that will be 
//displayed in chat area ,then we will add the function onSend,& then we will add the loading]
const ChatPanel = ({messages,onSend,loading}) => {
    //after that we have to scroll the chat section,when a new message comes(so we have to add one reference)
    const bottomRef=useRef(null);//so just add const bottomRef equal to useRef(),& initialise it using null [get the useRef from react]

    //now after that here we will add one useEffect also,so just add useEffect(),in this useEffect add the arrow function()=>{}
    useEffect(()=>{//now in this arrow function,just use the bottomRef.current?.scrollIntoView(),& here we will add the behaviour,it will be auto
        bottomRef.current?.scrollIntoView({behaviour : "auto"});
    },[messages,loading]);//& provide the dependency arr[],& in this dependency arr just add the messages(so when the messages
    //are changing it will scroll the chat box),then we will add the loading also
    //so it will scroll the chatbox at the bottom

  //now come here in this return
  return (//in this return we will create a div,in this div we have to add flex layout with the white background
    <div className='flex flex-col h-full bg-white'>{/*then we will display the messages*/}
      {/*Messages*/}
      <div className='flex-1 overflow-y-auto p-3 space-y-3 hide-scrollbar'>{/*for displaying messages create a div */}
        {/*& after that let's use the messages arr,so just add messages.length is equal to 0,& add parenthesis(),& here provide
        a div,so if the messages length is 0 in this case we have to display one message(so let's wrap this message inside a div)*/}
        {messages.length === 0 && (
            <div className='flex items-center justify-center h-full'>{/*& within this div create the message in p tag(now in this p tag we will add the message)*/}
                <p className='text-zinc-400 text-sm text-center'>Ask AI to modify your website</p>
            </div>
        )}

        {/*now after that let's come here,here we will again add the curly braces {},& messages.map(),in this map add the arrow function()=>{}
        & simply add this parenthesis(),now in this parameter we will get the individual message(msg) & index number(i)*/}

        {messages.map((msg,i)=>(//& simply return a div,now in this div we have to add the key={},property
            <div key={i}> {/*so the key will be our index(i)*/}
                <div className='flex gap-2.5 items-start'>{/*then we will add the another div here*/}
                    {/*let's create 2 div here*/} {/*in this first one div,we will check the Role,so just add curly braces{}*/}
                    <div className='shrink-0 w-6 h-6 rounded-md flex items-center justify-center mt-0.5 bg-zinc-50'>
                        {msg.role === 'user' ? (//& add msg.role property,if the role is equal to user,in this case just add the parenthesis(),& here we will add the UserIcon*/}
                            <UserIcon size={14} className='text-zinc-500'/>
                        ) : (//& if it is not equal to user then we will add the another parenthesis(),& provide the another icon,so just add BotMessageSquareIcon*/}
                            <BotMessageSquareIcon size={14} className='text-zinc-700'/>
                        )}
                    </div>
                    <div className='flex-1 min-w-0'>{/*in this one div,we have to display the name like You or AI,so just add the flex layout*/}
                        <p className='text-xs font-medium text-zinc-500 mb-1 uppercase tracking-wider'>{/*& provide the text in p tag*/}
                            {msg.role === 'user' ? "You" : "AI"} {/*in this p tag,just add the msg.role,so if the role is equal
                            to user,in this case we will display You else we will display AI*/}
                        </p>
                        
                        {/*after that let's add another p tag,& within this div provide the curly braces{},& in this curly braces
                        just add msg.content.split(),& provide the - `/ then we will add .map(),in this map provide the text 
                        & index(i),here let's add span tag,& provide the key={},key will be index(i),then we will add another span*/}
                        <p className='text-[13px] text-zinc-700 leading- tracking-wider whitespace-pre-wrap wrap-break-word'>
                            {msg.content.split("- `/").map((text,i)=>(
                                <span key={i} className='block mt-3'>
                                    <span className={i===0 ? "hidden" : "" }>- `/</span>
                                    {text} {/*& after this span,let's add curly braces{},in this curly braces add text
                                    {/*in this span tag provide the -`/ & then we add the className here,so in this className we will add curly braces{},& if index(i) equal to 0 then hidden else empty string*/}
                                </span>
                            ))}
                        </p>
                    </div>
                </div>
            </div>
        ))}
        {/*now let's come here,& here we will add curly braces{},& in this {} add loading,if the loading is true in this case
        just add a div,after that we will display the BotIcon,& then we will display some loader iconss*/}
        {loading && (
            <div className='flex gap-2.5 items-start'>
                <div className='shrink-0 w-6 h-6 rounded-md flex items-center justify-center mt-0.5 bg-zinc-900/5'>{/*so let's create one div,& inside this div we will add the BotIcon,for this icon just set the size 13 & provide the className*/}
                    <BotIcon size={13} className='text-zinc-900'/>
                </div>
                <div className='flex-1'>{/*here we will add another div,in this div we will add text in p tag,so the text is AI*/}
                    <p className='text-[11px] font-medium text-zinc-400 mb-2 uppercase tracking-wider'>AI</p>
                    <div className='dot-loader'>{/*& then we will create one div,inside this div create multiple span tag & here we will add the className called dot-loader*/}
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        )}
        {/*after that here just before this closing div,just add one div & provide the reference & the reference will be 
        bottomRef, that will help us to scroll the chat area*/}
        <div ref={bottomRef}/>
      </div>


      {/*& after displaying the messages,we have to add one input field also,using this input field we can add our new chat
       messages*/}

      {/*Input*/}

      {/*here we will display our input field,so simply add a div & in this div provide some classes & then we have to add our
      component,so we have already created this prompt input component*/}
      <div className='p-3 border-t border-zinc-200'>
        <PromptInput onSubmit={onSend} loading={loading} placeholder='Ask AI to modify...' autoFocus/>
        {/*in this PromptInput here we will add the props that is onSubmit={},& in this onSubmit add onSend,then loading it
        will be loading,then we will add the placeholder,so just add the text ask AI to modify,then we will add autoFocus*/}
      </div>


    </div>
  )
}

export default ChatPanel
//so we have created one component(ChatPanel) here,now let's mount this component on our Builder page
