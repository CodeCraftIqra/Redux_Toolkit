import { useState } from "react"
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todo";

export default function AddForm() {
    const [task , setTask] = useState("")
    const dispatch = useDispatch();

    const submittHandler = (evt) => {
        evt.preventDefault();
        console.log(task);
        dispatch(addTodo(task))
        setTask("");
    }

    return ( 
        <>
            <form onSubmit={submittHandler}>
                <input type="text" placeholder="Add a new todo" onChange={(e)=> setTask(e.target.value) } />
                <button>Add Task</button>
            </form>
        </>
    )
}