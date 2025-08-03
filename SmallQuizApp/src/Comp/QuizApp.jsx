import React, { useState } from 'react'
import quizData from './asset/questions'
import QuizAppOptions from './QuizAppOptions'
import EndingPage from './EndingPage'

export default function QuizApp() {
  const [questionNumber,setquestionNumber]=useState(1)
  const [selected,setSelected]=useState(Array(10).fill(-1))
  const [end,setEnd]=useState(false)
  const nextQ=()=>{
    if(questionNumber+1>10)return(setEnd(true))
    setquestionNumber(questionNumber+1)
  }
  const Ending=()=>{
    setEnd(true)
  }
  const resetQuiz=()=>{
    setquestionNumber(1)
    setSelected(Array(10).fill(-1))
    setEnd(false)
  }
  if(end){return(<EndingPage selected={selected} resetQuiz={resetQuiz}/>)}
  return (
    <div>
      <div className='w-full   h-screen border-2 flex items-center'>
        <div className=' border-2 mx-auto'>
          <div className='w-full border-2 border-amber-200 text-3xl font-bold text-center p-3'>
            Quiz App
          </div>
          <div className='w-[500px] border-2 border-blue-200 text-2xl p-3'>
            <p className=' p-3'>Question {questionNumber} : {quizData[questionNumber-1].question}</p>
            {
              quizData[questionNumber-1].options.map((obj,idx)=>{
                return(
                  <QuizAppOptions obj={obj} idx={idx} selected={selected} setSelected={setSelected} questionNumber={questionNumber}/>
                )
              })
            }
          </div>
          <div className='flex  w-full justify-around p-2'>
            <div className='border-1 p-1 px-3 hover:bg-gray-200 duration-300' onClick={nextQ}>Next</div>
            <div className='border-1 p-1 px-3 hover:bg-gray-200 duration-300' onClick={Ending}>Submit</div>
          </div>
        </div>
      </div>
    </div>
  )
}
