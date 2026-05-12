import React, { useEffect, useState } from 'react'

const Form = () => {
    const[abc,setAbc] = useState(0);
    console.log("counter is update",abc);
    useEffect(()=>{
        alert("counter Update");
    },[abc]);
  return (
    <>
    
    <div className='justify-center items-center h-screen'>
        <div>
           <h1 className='text-center text-4xl'>Counter App</h1>
        </div>
        <div className='bg-[#45423F] py-20 mx-5 mt-4 rounded-sm'>
             <h1 className='text-center mt-1 text-white text-2xl'>Counter : {abc}</h1>
        <div className='items-center justify-center flex mt-4'>
            
         <button onClick={()=>setAbc(abc+1)} className='px-6 py-2 bg-gray-900 rounded-sm text-shadow-white text-white'>Increment</button>
    <button onClick={()=>setAbc(abc-1)} className='px-6 py-2 bg-gray-900 rounded-sm text-shadow-white text-white ml-4'>Decrement</button>
     <button onClick={()=>setAbc(0)} className='px-6 py-2 bg-gray-900 rounded-sm text-shadow-white text-white ml-4'>Reset</button>
    </div>
    </div>
    </div>
    </>
  )
}

export default Form