import { Model } from "@nozbe/watermelondb";
import { field } from "@nozbe/watermelondb/decorators";
import TABLE_NAMES from "constants/tableName";

export default class AllTehsil extends Model {
  static table = TABLE_NAMES.ALL_TEHSIL;

  @field("server_id") serverId;
  @field("location_mapping_id") locationMappingId;
  @field("value") value;
  @field("value_eng") valueEng;
  @field("created_by") createdBy;
  @field("created_on") createdOn;
  @field("last_updated_by") lastUpdatedBy;
  @field("last_updated_on") lastUpdatedOn;
  @field("status") status;
  @field("location_mapping_data_id") locationMappingDataId;

  @field("is_exam_downloaded") isExamDownloaded;
}
