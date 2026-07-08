import { useNavigate, useParams } from "react-router-dom";
import "../style/AddBar.css"
import { useEffect, useState } from "react";
function UpdateTask() {
    const [taskData, setTaskData] = useState();
    const navigate = useNavigate()
    const {id} =useParams()
    useEffect(()=>{
        getTask(id)
    }, [id])

    const getTask=async(id)=>{
        let task = await fetch(`http://localhost:5000/task/`+id);
        task= await task.json()

        if(task.result){
            setTaskData(task.result)
        }
    }
    const UpdateTask=async()=>{
        console.log("Function called",taskData)
        let task = await fetch("http://localhost:5000/update-task",{
            method:"PUT",
            body: JSON.stringify(taskData),
            headers:{
                "Content-Type":"application/Json"
            }
        });
        task=await task.json()
        if (task.result){
            navigate("/")
        }
    }

  
    return (
        <div className="container">
            <h1>UpdateTask here</h1>

            <label htmlFor="">Title</label>
            <input value={taskData?.title} onChange={(event) => setTaskData({ ...taskData, title: event.target.value })} type="text" name="title" placeholder="Enter Task title" />

            <label htmlFor="">Description</label>
            <textarea value={taskData?.description} onChange={(event) => setTaskData({ ...taskData, description: event.target.value })} rows={5} name="description" placeholder="Enter Task" id=""></textarea>

            <button onClick={UpdateTask}>Update task</button>


        </div>
    )
}
export default UpdateTask;