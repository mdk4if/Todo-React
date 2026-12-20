
import { useEffect, useState } from "react";

const Todo = () => {

    // Read tasks from localStorage
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    // State to add and update tasks
    const [newTask, setNewTask] = useState("");

    // Save tasks whenever they change
    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const handleInputChange = (e) => {
        setNewTask(e.target.value);
    };

    const addTask = () => {
        if (newTask.trim() !== "") {
            setTasks((prev) => [...prev, newTask]);
            setNewTask("");
        }
    };

    const delTask = (index) => {
        const filteredTask = tasks.filter(
            (task, filteredTaskIndex) => filteredTaskIndex !== index
        )
        setTasks(filteredTask)
        localStorage.setItem("tasks", JSON.stringify(filteredTask));
    }

    const editTask = (index) => {
        const taskToEdit = tasks[index]
        delTask(taskToEdit)
        setNewTask(taskToEdit)
    }

    return (
        <div className="container">
            <div className="todo">
                <div className="heading">
                    <h1>Todo App</h1>
                </div>


                {/* Create */}
                <div className="input-box">
                    <input
                        type="text"
                        placeholder="Enter your task..."
                        onChange={handleInputChange}
                        value={newTask}
                    />

                    <button onClick={addTask}>Add Task</button>
                </div>

                {/* Read */}
                <div className="task-list">
                    {tasks.length > 0 ? (
                        tasks.map((task, index) => (
                            <div className="task" key={index}>
                                <div className="task-info">
                                    <p>{task}</p>
                                </div>

                                <div className="actions">
                                    <button className="edit" onClick={() => editTask(index)}>
                                        Edit
                                    </button>

                                    <button className="delete" onClick={() => delTask(index)}>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No task to show</p>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Todo;
