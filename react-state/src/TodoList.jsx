import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList(){
    let [todos,setTodos]=useState([{task:"eat",id:uuidv4(),isDone:false},{task:"code",id:uuidv4(),isDone:false},{task:"sleep",id:uuidv4(),isDone:false}]);
    let [newTodo,setNewTodo]=useState("");
    let addNewTask=()=>{
        setTodos(()=>{
            return [...todos,{task:newTodo,id:uuidv4(),isDone:false}];
        });
        setNewTodo("")
    }
    let updateTask=(e)=>{
        setNewTodo(e.target.value);
    }
    let deleteTodo=(id)=>{
        setTodos((prevTodos)=>todos.filter((prevTodos)=>prevTodos.id != id));
    }
    let markAllAsDone=()=>{
        setTodos((prevTodos)=>prevTodos.map((todo)=>{
            return{
                ...todo,
                isDone:true
            }
        })
    )
    }

    let markAsDone=(id)=>{
        setTodos((prevTodo)=>prevTodo.map((todo)=>{
            if(todo.id==id){
                return{
                    ...todo,
                    isDone:true
                }
            }
            else{
                return todo;
            }
        })
    )
    }
    return(
        <div>
            <input placeholder="Add a Task!" value={newTodo} onChange={updateTask}/>
            <button
                onClick={addNewTask}>
                Add
            </button>
            <br /><br />
            <hr />
            <h4>Tasks Todo </h4>
            <ul>
                {todos.map((todo)=>(
                    <li key={todo.id}>
                        {
                        todo.isDone?(<span style={{textDecoration:"line-through"}}>{todo.task}</span>):<span>{todo.task}</span>
                        }
                        &nbsp;
                        <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
                        <button onClick={()=>markAsDone(todo.id)}>markAsDone</button>
                    </li>
                ))}
            </ul>
            <br />
            <button onClick={markAllAsDone}>markAllAsDone</button>
        </div>
    );
}