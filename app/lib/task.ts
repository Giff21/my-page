"use server"; //pour compilateur. précise code est pur serveur

import { cacheTag, updateTag } from "next/cache";
import { db } from "../../db";
import { tasksTable } from "../../db/schema";
import { eq } from "drizzle-orm";

export async function getTask() {
  "use cache";
  cacheTag("task");
  const result = await db.select().from(tasksTable);
  return result;
}

export async function createTask(form: FormData) {
  const task = form.get("taskName")?.toString();
  if (task) {
    await db.insert(tasksTable).values({ title: task }); // géné quand utilise db faut await avant
  }
  updateTag("task");
}

export async function deleteTask(form: FormData) {
  const task = form.get("taskId");
  if (task) {
    await db.delete(tasksTable).where(eq(tasksTable.id, task.toString())); // eq --> compare taskTable.id avec task.toString() (car task est un FormData donc pas string)
  }
  updateTag("task");
}

//revalidateTag("task", "max"); //relaod task (here, when new added -> cacheTag)
