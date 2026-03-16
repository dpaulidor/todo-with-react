import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus, Trash, CheckCircle } from "lucide-react";

function App() {

  const iconSize = 16;

  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    isComplete: false,
  });

  const [taskList, setTaskList] = useState([]);

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function add(task) {
    const newTask = {
      ...task,
      id: uuidv4(),
      isComplete: false,
    };

    setTaskList((previous) => [...previous, newTask]);

    setFormData({
      title: "",
      desc: "",
    });
  }

  function deleteTask(id) {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  }

  function complete(id) {
    const newList = taskList.map((task) =>
      task.id === id
        ? { ...task, isComplete: true }
        : task
    );

    setTaskList(newList);
  }

  return (

    <div className="app">
      <h1>My Todo App</h1>
      <form>
        <input
          type="text"
          name="title"
          placeholder="Enter task"
          onChange={handleChange}
          value={formData.title}
        />

        <input
          type="text"
          name="desc"
          placeholder="Enter task description"
          onChange={handleChange}
          value={formData.desc}
        />

        <button
          type="button"
          onClick={() => add(formData)}
        >
          <Plus size={iconSize} />
          Add
        </button>

      </form>
      <h2 className="section-title">To do</h2>
      <ul>
        {taskList
          .filter((task) => !task.isComplete)
          .map((task) => (
            <li key={task.id}>
              <div className="task-text">
                <p>{task.title}</p>
                <p>{task.desc}</p>
              </div>

              <div className="actions">
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  <Trash size={iconSize} />
                  Delete
                </button>

                <button
                  className="complete-btn"
                  onClick={() => complete(task.id)}
                >
                  <CheckCircle size={iconSize} />
                  Complete
                </button>

              </div>

            </li>
          ))}

      </ul>
      <h2 className="section-title">Completed</h2>
      <ul className="completed">

        {taskList
          .filter((task) => task.isComplete)
          .map((task) => (

            <li key={task.id}>
              <div className="task-text">
                <p>{task.title}</p>
                <p>{task.desc}</p>
              </div>
            </li>

          ))}

      </ul>


    </div>

  );
}

export default App;
