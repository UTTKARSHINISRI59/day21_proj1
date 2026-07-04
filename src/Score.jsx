import React, { useState } from 'react'

function Score() {
     const [score,setScore]=useState(0);
  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500'>
        <div className='bg-white p-10 rounded-2xl shadow-lg shadow-green-500 text-center w-[400px]'>
            <h2 className='text-2xl font-bold text-gray-700 mb-2'>hello</h2>
            
            <p className=' hidden text-gray-500 mb-6'>state example using
                <span className='font-bold'>  use state()</span></p>
                <h1 className='text-7xl font-extrabold text-blue-600 mb-8'>{score}</h1>
                <button className='bg-green-400 px-8 py-4 text-lg font-semibold rounded-xl hover:bg-blue-700 shadow-[0_0_30px_rgba(0,0,0,1)] active:scale-5 transition-all duration-200 m-2'onClick={()=>{setScore(score+1)}} >increment</button>
                <button className='bg-green-400 px-8 py-4 text-lg font-semibold rounded-xl hover:bg-yellow-500 shadow-[0_0_30px_rgba(0,0,0,1)] active:scale-5 transition-all duration-200'onClick={()=>{setScore(0)}}>reset</button>
                <button className='bg-green-400 px-8 py-4 text-lg font-semibold rounded-xl hover:bg-red-700 shadow-[0_0_30px_rgba(0,0,0,1)] active:scale-5 transition-all duration-200 m-2'onClick={()=>{setScore(score>0 ?score-1 :0)}}>decrement</button></div>
        {/* <h1>{sc}</h1>
        <button>click me</button> */}
    </div>
  )
}

export default Score
// we can also use r,l,t,b in place of br
// margin bottom-mb