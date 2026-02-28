import { appSchema, tableSchema } from "@nozbe/watermelondb";
import { madarsa_with_tehsil_columns } from "./columns/markizNigran";

export const schema = appSchema({
  version: 1,
  tables: [
    // Markiz Nigran
    tableSchema({
      name: "madarsa_with_tehsil",
      columns: madarsa_with_tehsil_columns,
    }),
  ],
});
