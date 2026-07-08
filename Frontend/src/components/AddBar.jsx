import { useNavigate } from "react-router-dom";
import "../style/AddBar.css"
import { useState } from "react";
function Addtask() {
    const[taskData,setTaskData]=useState();
    const navigate=useNavigate()
    const handleAddTask= async()=>{
        console.log(taskData);
        let result = await fetch("http://localhost:5000/add-task",{
            method:"Post",
            body:JSON.stringify(taskData),
            headers:{
                "Content-Type":"Application/json"
            }
        })
        result=await result.json()
        if(result){
            navigate("/");
            console.log("new task Added");
        }
    }
    return (
        <div className="container">
            <h1>Add New Task here</h1>
            
                <label htmlFor="">Title</label>
                <input onChange={(event)=>setTaskData({...taskData,title:event.target.value})} type="text" name="title" placeholder="Enter Task title" />

                <label htmlFor="">Discription</label>
                <textarea onChange={(event) => setTaskData({ ...taskData, description : event.target.value })} rows={5} name="description" placeholder="Enter Task" id=""></textarea>

                <button onClick={handleAddTask}>Add New task</button>

            
        </div>
    )
}
export default Addtask;