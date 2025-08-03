import React, { useState } from 'react'

export default function QuizAppOptions({obj,idx,selected,setSelected,questionNumber}) {
    
    return (
    <div>
        <div className={`text-xl border-2 border-green-300 p-4 mt-1 duration-200 ${ selected[questionNumber-1]===(idx)?'bg-gray-200':'bg-white'}`} onClick={()=>{
            setSelected(prev=>{
                const updated=[...prev]
                updated[questionNumber-1]=selected[questionNumber-1]===idx?-1:idx
                return updated
            }
            )
        }
        } >
            <span>
                Option {idx + 1}: &nbsp;&nbsp;{obj}
            </span>
        </div>
    </div>
    )
}
