import { getTask, createTask, deleteTask } from "../lib/task";
import Navbar from "../components/Navbar/Navbar";

export default async function ToDo() {
  const tasks = await getTask();
  return (
    <div className="flex flex-col flex-1 items-left justify-left bg-zinc-50 font-sans dark:bg-black">
      <Navbar />
      <section>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1>To Do List :</h1>
        </div>
        <br />
        <div>
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                {task.title}
                <form action={deleteTask}>
                  <input type="hidden" name="taskId" value={task.id} />
                  <button
                    type="submit"
                    style={{ backgroundColor: "black", color: "white" }}
                    className="rounded px-2 py-1 text-sm"
                  >
                    Delete
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </div>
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
      </section>
    </div>
  );
}
