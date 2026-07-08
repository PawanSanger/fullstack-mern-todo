import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../style/List.css"; 
export default function List() {
    const [taskData, setTaskData] = useState();
    useEffect(() => {
        getListData();
    }, [])
    const getListData = async () => {
        let list = await fetch("http://localhost:5000/tasks");
        list = await list.json()

        if (list.success) {
            setTaskData(list.result)
        }
    }

    const deleteTask = async (id) => {
        let item = await fetch("http://localhost:5000/delete/"+id,{method:"delete"});
        item = await item.json()

        if (item.success) {
            getListData()
        }
    }
    return (
        <div>
            <h1>ToDo List </h1>
            <ul className="task-list">
                <li className="list-header">
                    S.No
                </li >
                <li className="list-header">
                    Title
                </li>
                <li className="list-header">
                    Description
                </li>
                <li className="list-header">
                    Action
                </li>

                {
                    taskData && taskData.map((item, index) => (
                        <Fragment key={item._id}>
                            <li className="list-item"> {index + 1} </li>
                            <li className="list-item">
                                {item.title}
                            </li>
                            <li className="list-item">
                                {item.description}
                            </li>
                            <li className="list-item">
                                <div className="action-btn">
                                <button onClick={()=>deleteTask(item._id)} className="Delete-item">Delete</button>
                                <Link to={"update/"+item._id} className="Update-item">Update</Link>
                                </div>
                            </li></Fragment>
                    ))
                }
            </ul>
        </div>
    )
}

