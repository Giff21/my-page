"use server"; //pout compilateur. précise code est pur serveur

import { cacheTag, revalidateTag } from "next/cache";

const tasks: string[] = [];

export async function getTask() {
  "use cache";
  cacheTag("task");
  return tasks;
}

export async function createTask(form: FormData) {
  const task = form.get("taskName")?.toString();
  if (task) {
    tasks.push(task);
  }
}

revalidateTag("task", "max"); //relaod task (here, when new added -> cacheTag)
