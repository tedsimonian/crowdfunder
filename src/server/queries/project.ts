import "server-only";

import { db } from "~/server/db";

export const getProjects = async () => {
  return db.query.projects.findMany();
};
