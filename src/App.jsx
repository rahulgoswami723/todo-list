import React from "react";
import { useState } from "react";

const App = () => {
  const [todulist, setTodulist] = useState([]);

  let submitTodo = (event) => {
    let todoName = event.target.todoName.value;

    if (!todulist.includes(todoName)) {
      let finalDoList = [...todulist, todoName];
      setTodulist(finalDoList);
    } else {
      alert("already exist");
    }
    event.preventDefault();
  };
  let list = todulist.map((value,index)=>{
    return(

      <TodoListTasks value={value} key={index} indexNumber={index}
      todulist={todulist}
      setTodulist={setTodulist}
      />
    )
    
  })

  return (
    <div className="app">
      <h1>Todo list</h1>
      <form onSubmit={submitTodo}>
        <input type="text" name="todoName" />
        <button>save</button>
      </form>

      <div className="tasks">
        <ul> 
       {list}
        </ul>
      </div>
    </div>
  );
};

export default App;

function TodoListTasks({value,indexNumber,todulist,setTodulist}){

const [status, setStatus] = useState(false)

   let deleteRow=()=>{
    let finalDoList=todulist.filter((v,i)=> i!==indexNumber)
    setTodulist(finalDoList)
   }

   let checkstatus = ()=>{
    setStatus(!status)
   }

  return(
     <li className={(status)?'checked':''} onClick={checkstatus}>{indexNumber+1} {value} <span onClick={deleteRow}>&times;</span></li>
  )
}