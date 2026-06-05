import { useState } from 'react'
import './index.css'

export default function Counter(){
    let [count,setCount]= useState(0);

    let incCount=()=>{
        setCount((currCount)=>{
            return currCount+1;
        });
        setCount((currCount)=>{
            return currCount+1;
        });
        // setCount(count+1);
    }

    return(
        <div>
            <p>Count:{count}</p>
            <button onClick={incCount}>click</button>
        </div>
    );
}