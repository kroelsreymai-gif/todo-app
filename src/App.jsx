import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

function App() {

  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");


  // ADD TASK
  const addTask = () => {

    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false
    };

    setTasks([...tasks, newTask]);

    setInput("");

  };


  // DELETE TASK
  const deleteTask = (id) => {

    setTasks(tasks.filter(t => t.id !== id));

  };


  // TOGGLE COMPLETE
  const toggleTask = (id) => {

    setTasks(
      tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

  };


  // COUNTER

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(t => t.completed).length;

  const activeTasks = tasks.filter(t => !t.completed).length;



  // FILTER

  const filteredTasks = tasks.filter(t => {

    if (filter === "completed") return t.completed;

    if (filter === "active") return !t.completed;

    return true;

  });



  return (

    <div className="mainContainer">


      <div className="todoBox">

        <h2>My ToDo List 📝</h2>


        <div className="inputBox">

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter task..."
          />

          <button onClick={addTask}>
            Add
          </button>

        </div>



        <p className="counter">

          Total: {totalTasks} |
          Active: {activeTasks} |
          Done: {completedTasks}

        </p>



        <div className="filters">

          <button onClick={() => setFilter("all")}>
            All
          </button>

          <button onClick={() => setFilter("active")}>
            Active
          </button>

          <button onClick={() => setFilter("completed")}>
            Done
          </button>

        </div>



        <ul>

          {filteredTasks.map(task => (

            <li key={task.id}>

              <span
                onClick={() => toggleTask(task.id)}
                className={task.completed ? "done" : ""}
              >

                {task.text}

              </span>


              <button
                onClick={() => deleteTask(task.id)}
              >

                X

              </button>

            </li>

          ))}

        </ul>


      </div>

    </div>

  );
}

export default App;