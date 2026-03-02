import { Database } from "@nozbe/watermelondb";
import SQLiteAdapter from "@nozbe/watermelondb/adapters/sqlite";

import { schema } from "./schema";
import { migrations } from "./migrations";
import MadarsaWithTehsil from "./models/markiz-nigran/MadarisWithTehsil";
import AllTehsil from "./models/markiz-nigran/AllTehsil";

// adapter configuration changed in Watermelon 0.27+.  Specify a `migrations`
// object so that the database can be upgraded cleanly when the `schema.version`
// is incremented.
const adapter = new SQLiteAdapter({
  schema,
  dbName: "talemiMarakizDB",
  migrations,
});

const database = new Database({
  adapter,
  modelClasses: [MadarsaWithTehsil, AllTehsil],
});

export default database;
