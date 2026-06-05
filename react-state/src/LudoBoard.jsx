import { useState } from "react";

export default function LudoBoard(){
    let [moves,setMoves]=useState({blue: 0,Yellow: 0,Green: 0,Red: 0});
    let updateBlue=()=>{
        setMoves((preMove)=>{
            return {...preMove,blue:preMove.blue+=1}
        });
    };
    let updateYellow=()=>{
        moves.Yellow+=1;
        setMoves({...moves});
    };
    let updateGreen=()=>{
        moves.Green+=1;
        setMoves({...moves});
    };
    let updateRed=()=>{
        moves.Red+=1;
        setMoves({...moves});
    };
    return(
        <div>
            <p>Game Begins</p>
            <div className="board">
                <p>Blue moves ={moves.blue}</p>
                <button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
                <p>Yellow moves ={moves.Yellow}</p>
                <button style={{backgroundColor:"Yellow",color:"black"}} onClick={updateYellow}>+1</button>
                <p>Green moves ={moves.Green}</p>
                <button style={{backgroundColor:"Green"}} onClick={updateGreen}>+1</button>
                <p>Red moves ={moves.Red}</p>
                <button style={{backgroundColor:"Red"}} onClick={updateRed}>+1</button>
            </div>
        </div>
    );
}