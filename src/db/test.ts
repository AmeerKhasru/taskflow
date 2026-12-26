import { sql } from "drizzle-orm";
import { db } from "./index";

const result = await db.execute(sql`select now()`);
console.log("Connected:", result.rows);
process.exit(0);
