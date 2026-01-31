import { createSlice , nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos : [{id:"123", title: "Learn Redux Toolkit", isDone: false}]
}

export const todoSlice =createSlice({
    name:"todo",
    initialState,
    reducers : {
        addTodo : (state , action) => {
            const newTodo = {
                id : nanoid(),
                task : action.payload,
                isDone : false
            };
            state.todos.push(newTodo); //direct mutation allowed in redux but earlier in react we have to destructure and create a new array and then add new item or make a copy of object
        },
        deleteTodo : (state , action) => {
           state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        markAsDone : (state , action) => {
            state.todos.map((todo) => {
                if(todo.id === action.payload){
                    todo.isDone = true;
                }
            })
        },
    }
})

//Action creators are generated for each case reducer function by redux toolkit itself
export const { addTodo , deleteTodo , markAsDone} = todoSlice.actions;
export default todoSlice.reducer;