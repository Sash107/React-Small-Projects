import React, { useEffect, useState } from 'react'
import quizData from './asset/questions'

export default function EndingPage({selected,resetQuiz}) {
  const [score,setScore]=useState(0)
  
  console.log(selected)
  useEffect(()=>{
    let calcscore=0
    selected.forEach((val,idx)=>{
      if(val!=-1 && quizData[idx].answer===quizData[idx].options[val]){
        calcscore++; console.log(idx)
      }
    })
    setScore(calcscore)
  },[])
  const again=()=>{
    resetQuiz()
  }
  return (
    <div>
      <div >
      <div className='w-full   h-screen border-2 flex items-center'>
        <div className=' border-2 mx-auto'>
          <div className='w-full border-2 border-amber-200 text-3xl font-bold text-center p-3'>
            Result
          </div>
          <div className='w-[500px] border-2 border-blue-200 text-2xl p-3'>
            Score: {score}
          </div>
          <div className='flex  w-full justify-around p-2'>
            <div className='border-1 p-1 px-3 hover:bg-gray-200 duration-300'onClick={again}>Take the Quiz again</div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}
