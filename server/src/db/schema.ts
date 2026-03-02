import {pgTable, serial, varchar, integer } from "drizzle-orm/pg-core"

export const users = pgTable("users", {

    id: serial("id").primaryKey(),
    email: varchar("email").notNull().unique()
})

export const jobs = pgTable("jobs", {

    id: serial("id").primaryKey(),
    job_title: varchar("job_title").notNull(),
    job_employer: varchar("job_employer").notNull(),
    city: varchar("city").notNull(), 
    user_id: integer("user_id").references(() => users.id,  {onDelete: "cascade"})
})