// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import { relations, sql } from "drizzle-orm";
import {
  index,
  pgTableCreator,
  timestamp,
  varchar,
  text,
  boolean,
  decimal,
  integer,
  primaryKey,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// Enums
export const ProjectStatus = {
  PENDING: "PENDING",
  DRAFT: "DRAFT",
  SUBMITTED: "SUBMITTED",
  REVISION_NEEDED: "REVISION_NEEDED",
  APPROVED: "APPROVED",
  CANCELLED: "CANCELLED",
  LIVE: "LIVE",
  FUNDED: "FUNDED",
  NOT_FUNDED: "NOT_FUNDED",
} as const;

export const BudgetPhase = {
  FUNDING: "FUNDING",
  MAKING: "MAKING",
  FULFILLING: "FULFILLING",
  OTHER: "OTHER",
} as const;

export const Shipping = {
  NO_SHIPPING: "NO_SHIPPING",
  SPECIFIC_COUNTRIES: "SPECIFIC_COUNTRIES",
  ANYWHERE: "ANYWHERE",
} as const;

export const Role = {
  ADMIN: "ADMIN",
  USER: "USER",
} as const;

export const VoteChoice = {
  YES: "YES",
  NO: "NO",
  ABSTAIN: "ABSTAIN",
  EXPIRED: "EXPIRED",
} as const;

export const VoteStatus = {
  OPEN: "OPEN",
  CLOSED: "CLOSED",
} as const;

export const Scenario = {
  FUNDING_RELEASE: "FUNDING_RELEASE",
  MILESTONE_EXTENSION: "MILESTONE_EXTENSION",
  CANCEL_PROJECT: "CANCEL_PROJECT",
  UPDATE_PROJECT: "UPDATE_PROJECT",
} as const;

export const TransactionType = {
  WITHDRAWAL: "WITHDRAWAL",
  DEPOSIT: "DEPOSIT",
  REFUND: "REFUND",
} as const;

/**
 * This is an example of how to use the multi-project schema feature of Drizzle ORM. Use the same
 * database instance for multiple projects.
 *
 * @see https://orm.drizzle.team/docs/goodies#multi-project-schema
 */
export const createTable = pgTableCreator((name) => `crowdfunder_${name}`);

// Tables
export const projects = createTable(
  "project",
  {
    id: varchar("id", { length: 255 }).primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    subtitle: text("subtitle"),
    description: text("description"),
    category: varchar("category", { length: 255 }).notNull(),
    subcategory: varchar("subcategory", { length: 255 }).notNull(),
    status: varchar("status", { length: 20 })
      .notNull()
      .default(ProjectStatus.DRAFT),
    userId: varchar("userId", { length: 255 }).notNull(),
    location: varchar("location", { length: 255 }).notNull(),
    imageId: varchar("imageId", { length: 255 }),
    campaignEndDate: timestamp("campaignEndDate"),
    currency: varchar("currency", { length: 3 }),
    goalAmount: decimal("goalAmount", { precision: 65, scale: 30 }),
    slug: varchar("slug", { length: 255 }).unique(),
    pinned: boolean("pinned").default(false),
    deleted: boolean("deleted").default(false),
    launchDate: timestamp("launchDate"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
      () => new Date(),
    ),
  },
  (table) => ({
    projectIdDeletedUnique: uniqueIndex("project_id_deleted_unique").on(
      table.id,
      table.deleted,
    ),
    projectSlugDeletedUnique: uniqueIndex("project_slug_deleted_unique").on(
      table.slug,
      table.deleted,
    ),
  }),
);

export const contracts = createTable("contract", {
  id: varchar("id", { length: 255 }).primaryKey(),
  projectId: varchar("projectId", { length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
    () => new Date(),
  ),
});

export const funds = createTable("fund", {
  id: varchar("id", { length: 255 }).primaryKey(),
  amount: decimal("amount", { precision: 65, scale: 30 }).default("0"),
  contractId: varchar("contractId", { length: 255 }).notNull(),
  userId: varchar("userId", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
    () => new Date(),
  ),
});

export const voteQuestions = createTable(
  "vote_question",
  {
    id: varchar("id", { length: 255 }).primaryKey(),
    scenario: varchar("scenario", { length: 20 }),
    contractId: varchar("contractId", { length: 255 }).notNull(),
    memo: text("memo"),
    status: varchar("status", { length: 10 })
      .notNull()
      .default(VoteStatus.OPEN),
    endAt: timestamp("endAt", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
      () => new Date(),
    ),
  },
  (table) => ({
    contractIdIdx: index("contractId_idx").on(table.contractId),
  }),
);

export const votes = createTable(
  "vote",
  {
    id: varchar("id", { length: 255 }).primaryKey(),
    choice: varchar("choice", { length: 10 }),
    questionId: varchar("questionId", { length: 255 }).notNull(),
    userId: varchar("userId", { length: 255 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .default(sql`CURRENT_TIMESTAMP`)
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
      () => new Date(),
    ),
  },
  (table) => ({
    questionIdIdx: index("questionId_idx").on(table.questionId),
  }),
);

export const transactions = createTable("transaction", {
  id: varchar("id", { length: 255 }).primaryKey(),
  type: varchar("type", { length: 20 }).notNull(),
  amount: decimal("amount", { precision: 65, scale: 30 }).notNull(),
  memo: text("memo"),
  contractId: varchar("contractId", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
    () => new Date(),
  ),
});

export const budgets = createTable("budget", {
  id: varchar("id", { length: 255 }).primaryKey(),
  projectId: varchar("projectId", { length: 255 }).notNull(),
  category: varchar("category", { length: 255 }).notNull(),
  description: text("description"),
  phase: varchar("phase", { length: 20 }).notNull(),
  estimatedCost: decimal("estimatedCost", {
    precision: 65,
    scale: 30,
  }).notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
    () => new Date(),
  ),
});

export const rewards = createTable("reward", {
  id: varchar("id", { length: 255 }).primaryKey(),
  projectId: varchar("projectId", { length: 255 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  amount: decimal("amount", { precision: 65, scale: 30 }).notNull(),
  description: text("description"),
  shipping: varchar("shipping", { length: 20 }).notNull(),
  estimatedDelivery: timestamp("estimatedDelivery").notNull(),
  quantity: integer("quantity"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
    () => new Date(),
  ),
});

export const rewardItems = createTable("reward_item", {
  id: varchar("id", { length: 255 }).primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  projectId: varchar("projectId", { length: 255 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
    () => new Date(),
  ),
});

export const milestones = createTable("milestone", {
  id: varchar("id", { length: 255 }).primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  deliveryDate: timestamp("deliveryDate"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
    () => new Date(),
  ),
  projectId: varchar("projectId", { length: 255 }).notNull(),
});

export const rewardToRewardItems = createTable(
  "reward_to_reward_item",
  {
    rewardId: varchar("rewardId", { length: 255 }).notNull(),
    rewardItemId: varchar("rewardItemId", { length: 255 }).notNull(),
    quantity: integer("quantity").default(1),
    assignedAt: timestamp("assignedAt").default(sql`CURRENT_TIMESTAMP`),
    assignedBy: varchar("assignedBy", { length: 255 }).notNull(),
  },
  (table) => ({
    pk: primaryKey(table.rewardId, table.rewardItemId),
  }),
);

export const images = createTable("image", {
  id: varchar("id", { length: 255 }).primaryKey(),
  url: varchar("url", { length: 1028 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).$onUpdate(
    () => new Date(),
  ),
});

// Relations
export const projectRelations = relations(projects, ({ one, many }) => ({
  image: one(images, { fields: [projects.imageId], references: [images.id] }),
  contract: one(contracts, {
    fields: [projects.id],
    references: [contracts.projectId],
  }),
  budgets: many(budgets),
  rewards: many(rewards),
  rewardItems: many(rewardItems),
  milestones: many(milestones),
}));

export const contractRelations = relations(contracts, ({ one, many }) => ({
  project: one(projects, {
    fields: [contracts.projectId],
    references: [projects.id],
  }),
  funds: many(funds),
  questions: many(voteQuestions),
  transactions: many(transactions),
}));

export const fundRelations = relations(funds, ({ one }) => ({
  contract: one(contracts, {
    fields: [funds.contractId],
    references: [contracts.id],
  }),
}));

export const voteQuestionRelations = relations(
  voteQuestions,
  ({ one, many }) => ({
    contract: one(contracts, {
      fields: [voteQuestions.contractId],
      references: [contracts.id],
    }),
    votes: many(votes),
  }),
);

export const voteRelations = relations(votes, ({ one }) => ({
  question: one(voteQuestions, {
    fields: [votes.questionId],
    references: [voteQuestions.id],
  }),
}));

export const transactionRelations = relations(transactions, ({ one }) => ({
  contract: one(contracts, {
    fields: [transactions.contractId],
    references: [contracts.id],
  }),
}));

export const budgetRelations = relations(budgets, ({ one }) => ({
  project: one(projects, {
    fields: [budgets.projectId],
    references: [projects.id],
  }),
}));

export const rewardRelations = relations(rewards, ({ one, many }) => ({
  project: one(projects, {
    fields: [rewards.projectId],
    references: [projects.id],
  }),
  items: many(rewardToRewardItems),
}));

export const rewardItemRelations = relations(rewardItems, ({ one, many }) => ({
  project: one(projects, {
    fields: [rewardItems.projectId],
    references: [projects.id],
  }),
  rewards: many(rewardToRewardItems),
}));

export const milestoneRelations = relations(milestones, ({ one }) => ({
  project: one(projects, {
    fields: [milestones.projectId],
    references: [projects.id],
  }),
}));

export const rewardToRewardItemRelations = relations(
  rewardToRewardItems,
  ({ one }) => ({
    reward: one(rewards, {
      fields: [rewardToRewardItems.rewardId],
      references: [rewards.id],
    }),
    rewardItem: one(rewardItems, {
      fields: [rewardToRewardItems.rewardItemId],
      references: [rewardItems.id],
    }),
  }),
);

export const imageRelations = relations(images, ({ many }) => ({
  projects: many(projects),
}));
