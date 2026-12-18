import { getTask, createTask, deleteTask } from "../lib/task";
import Navbar from "../components/Navbar/Navbar";

export default async function ToDo() {
  const tasks = await getTask();
  return (
    <>
      <Navbar />
      <main className="page-container">
        <h1 className="underline">To Do List :</h1>

        <br />
        <div>
          <h2>Add a new task</h2>

          <form action={createTask}>
            task:{" "}
            <input
              name="taskName"
              required
              className="border border-gray-700 rounded px-2 py-1"
            />
            <button
              type="submit"
              style={{ backgroundColor: "black", color: "white" }}
              className="rounded px-2 py-1 text-sm"
            >
              Add Task
            </button>
          </form>
        </div>
        <br />
        <ul className="task-list">
          {tasks.map((task) => (
            <li className="task-item" key={task.id}>
              {task.title}
              <form action={deleteTask}>
                <input
                  className="task-input"
                  type="hidden"
                  name="taskId"
                  value={task.id}
                />
                <span className="ml-2">
                  <button
                    type="submit"
                    style={{ backgroundColor: "black", color: "white" }}
                    className="rounded px-2 py-1 text-sm"
                  >
                    Delete
                  </button>
                </span>
              </form>
            </li>
          ))}
        </ul>
        <br />
      </main>
    </>
  );
}
