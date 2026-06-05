import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Counter from './counter'
import LikeButton from './LikeButton'
import LudoBoard from './LudoBoard'
import TodoList from './TodoList'
import Lottery from './Lottery'
import {Sum} from "./helper.js"
import './App.css'
let winCondition=(ticket)=>{
  return Sum(ticket)===15;
}

function App() {
  return(
    <>
      <Lottery winCondition={winCondition}/>
    </>
  )
}

export default App
