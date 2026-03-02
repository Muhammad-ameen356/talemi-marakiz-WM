// models/Madarsa.js
import { Model } from "@nozbe/watermelondb";
import { field } from "@nozbe/watermelondb/decorators";
import TABLE_NAMES from "constants/tableName";

export default class MadarsaWithTehsil extends Model {
  static table = TABLE_NAMES.MADARIS_WITH_TEHSIL;

  @field("server_id") serverId;
  @field("last_updated_on") lastUpdatedOn;
  @field("status") status;
  @field("created_by") createdBy;
  @field("last_updated_by") lastUpdatedBy;
  @field("created_on") createdOn;
  @field("name") name;
  @field("location") location;
  @field("location_name") locationName;
  @field("lat") lat;
  @field("lng") lng;
  @field("nigran_id") nigranId;
  @field("organization_id") organizationId;
  @field("image") image;
  @field("location_label") locationLabel;
  @field("nigran") nigran;
  @field("first_witness_name") firstWitnessName;
  @field("first_witness_phone") firstWitnessPhone;
  @field("second_witness_name") secondWitnessName;
  @field("second_witness_phone") secondWitnessPhone;
  @field("sponsored_amount") sponsoredAmount;
  @field("is_school_exists") isSchoolExists;
  @field("area_population") areaPopulation;
  @field("madarsa_code") madarsaCode;
  @field("madarsa_started_from") madarsaStartedFrom;
  @field("sabrah_mobile_number") sabrahMobileNumber;
  @field("end_reason") endReason;
  @field("status_description") statusDescription;
  @field("teacher_id") teacherId;
  @field("teacher_name") teacherName;
  @field("tehsil_id") tehsilId;
  @field("branch_users") branchUsers;
  @field("students_count") studentsCount;
}
