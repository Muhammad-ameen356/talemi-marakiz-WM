import { appSchema, tableSchema } from "@nozbe/watermelondb";
import { all_tehsil_columns, madarsa_with_tehsil_columns } from "./columns/markizNigran";
import TABLE_NAMES from "constants/tableName";

export const schema = appSchema({
  version: 1,
  tables: [
    // Markiz Nigran
    // This table is used to store the madaris with their associated tehsil information.
    tableSchema({
      name: TABLE_NAMES.MADARIS_WITH_TEHSIL,
      columns: madarsa_with_tehsil_columns,
    }),
    // This table is used to store the All tehsil information. It includes a local field `is_exam_downloaded` to track whether the exam data for that tehsil has been downloaded.
    tableSchema({
      name: TABLE_NAMES.ALL_TEHSIL,
      columns: all_tehsil_columns,
    }),
  ],
});
