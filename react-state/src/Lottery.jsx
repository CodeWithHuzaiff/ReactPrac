import { useState } from "react";
import TicketNum from './ticketNum'
import Button from './button'

export default function Lottery({winCondition}){
    let [lottery,setLottery]=useState(0);
    let isWining=winCondition(lottery);
    let getTicket=()=>{
        setLottery(Math.floor(Math.random()*900)+100);
    };
    return(
        <div>
            <h1>Lottery</h1>
            <TicketNum num={lottery} />
            <Button action={getTicket}/>
            <h2> 
                {
                    isWining && " Congratulations! you won"
                }
            </h2>
        </div>
    );
};


