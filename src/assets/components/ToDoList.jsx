import React, { useState } from "react";

function Todo(){
    const [value,setvalue]=useState('')
    const [tasks,setTasks]=useState([])

    function addTask(){
        if(!value.trim()) return
        setTasks([...tasks,value])
        setvalue('')
    }
    function removeTask(index){
        setTasks(tasks.filter((m,i)=>i!==index))
    }
return <>
<div>
<input type="text" className="border-2 border-blue-200 w-1/3 "value={value} placeholder="Add Task"  onChange={(e=>setvalue(e.target.value))}></input>
<button className="bg-green-700 rounded-b-md w-1/8 text-cyan-50 ml-2 " onClick={addTask}><b>Add Task</b></button>
</div>
<div>
<ul className="flex flex-col items-center">
    {tasks.map((t,i)=>(<li key={i} className="border-2 border-red-200 w-1/3 mt-2.5 flex justify-between items-center px-2"><span>{t}</span>
    <button className="bg-red-700 rounded-b-md w-1/8 text-cyan-50 ml-2 " onClick={()=>removeTask(i)}><b>-</b></button>
    </li>))}
</ul>
</div>
</>
}

export default Todo;