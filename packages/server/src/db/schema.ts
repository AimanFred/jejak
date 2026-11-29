import { pgTable, uuid, text, timestamp, integer } from 'drizzle-orm/pg-core';

export const freelancers = pgTable('freelancers', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  displayName: text('display_name').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const projects = pgTable('projects', {
  id: uuid('id').primaryKey().defaultRandom(),
  freelancerId: uuid('freelancer_id').references(() => freelancers.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(),
  clientName: text('client_name').notNull(),
  description: text('description'),
  status: text('status').default('active').notNull(),
  shareToken: text('share_token').notNull().unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const milestones = pgTable('milestones', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id').references(() => projects.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(),
  sortOrder: integer('sort_order').default(0).notNull(),
  status: text('status').default('pending').notNull(),
  dueDate: timestamp('due_date'),
});

export const updates = pgTable('updates', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id').references(() => projects.id, { onDelete: 'cascade' }).notNull(),
  milestoneId: uuid('milestone_id').references(() => milestones.id, { onDelete: 'set null' }),
  note: text('note').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});