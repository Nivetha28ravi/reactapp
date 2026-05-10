
import { useState } from "react"

function Counter()
{
    const[count,setcount]= useState(0)
    const[minmsg,setminmsg]= useState(true)

    const increment=()=>
    {
       setcount(count+1)
       setminmsg(true)
    }

    const decrement=()=>
    {
        if(count>0)
        {
            setcount(count-1)
        }
        else{
            setminmsg(false)
        }   
    }
    
    const handleReset=()=>
    {
         setcount(0)
         setminmsg(true)
    }
    
    return(
        <>
        <div className="container">
       <div className="counter">  <h1 className="c_header">COUNTER APP</h1>
        {
            minmsg?<h1 className="c_h1">{count}</h1>:<h1>Minimum limit reached</h1>
        }
            <div className="counter_1">
        

            <div className="btns">
            <button className="btn1" onClick={increment}><i class="fa-solid fa-plus fa-sm" style={{color: "rgb(220, 211, 211);"}}></i></button>
            <button className="btn2" onClick={decrement}><i class="fa-solid fa-minus fa-sm" style={{color: "rgb(220, 211, 211);"}}></i></button>

            <button className="btn3" onClick={handleReset}>Reset</button>
            </div>
            
        </div>
        </div></div>
        </>
        
    )
}       

export default Counter