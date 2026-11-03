import { getTask } from "../lib/task";

export default async function ToDo() {
  const tasks = await getTask();
  return (
    <section>
      <h1>To Do List</h1>
      <ul>
        {tasks.map((task: string) => (
          <li>{task}</li>
        ))}
      </ul>
      <form action="createTask">
        task: <input type="text" name="taskName" />
      </form>
    </section>
  );
}
