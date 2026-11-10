import { boolean, pgTable, text, uuid } from "drizzle-orm/pg-core";

export const tasksTable = pgTable("tasks", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  done: boolean().default(false).notNull(),
});

// "npx drizzle-kit push" a chaque changement de schema pour mettre a jour la base de données
// a changer pour l'exam
