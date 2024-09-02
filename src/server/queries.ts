import "server-only";

import { db } from "./db";

export const getPosts = async () => {
  return db.query.posts.findMany();
};
