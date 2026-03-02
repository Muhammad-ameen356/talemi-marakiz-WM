import TABLE_NAMES from "constants/tableName";
import database from "database";
import { Q } from "@nozbe/watermelondb";

export default async function syncAllTehsil(apiData) {
  try {
    const collection = database.collections.get(TABLE_NAMES.ALL_TEHSIL);

    await database.write(async () => {
      const existing = await collection.query().fetch();

      const existingMap = {};
      existing.forEach((t) => {
        existingMap[t.serverId] = t;
      });

      for (const apiItem of apiData) {
        const existingRecord = existingMap[apiItem.id];

        if (existingRecord) {
          existingRecord.update((t) => {
            t.locationMappingId = apiItem.locationMappingId;
            t.value = apiItem.value;
            t.valueEng = apiItem.valueEng;
            t.createdBy = apiItem.createdBy;
            t.createdOn = apiItem.createdOn;
            t.lastUpdatedBy = apiItem.lastUpdatedBy;
            t.lastUpdatedOn = apiItem.lastUpdatedOn;
            t.status = apiItem.status;
            t.locationMappingDataId = apiItem.locationMappingDataId;

            // preserve local field
            t.isExamDownloaded = existingRecord.isExamDownloaded ?? false;
          });
        } else {
          collection.create((t) => {
            t.serverId = apiItem.id;
            t.locationMappingId = apiItem.locationMappingId;
            t.value = apiItem.value;
            t.valueEng = apiItem.valueEng;
            t.createdBy = apiItem.createdBy;
            t.createdOn = apiItem.createdOn;
            t.lastUpdatedBy = apiItem.lastUpdatedBy;
            t.lastUpdatedOn = apiItem.lastUpdatedOn;
            t.status = apiItem.status;
            t.locationMappingDataId = apiItem.locationMappingDataId;

            t.isExamDownloaded = false;
          });
        }
      }
    });

    console.log("All_Tehsil synced successfully");
  } catch (error) {
    console.error("Sync Error:", error?.stack || error);
  }
}

export const observeAllTehsil = () => {
  return database.collections.get(TABLE_NAMES.ALL_TEHSIL).query().observe();
};

export const updateExamDownloaded = async (serverId) => {
  const collection = database.collections.get(TABLE_NAMES.ALL_TEHSIL);

  const records = await collection.query(Q.where("server_id", serverId)).fetch();
  const record = records[0];
  if (!record) return;

  await database.write(async () => {
    await record.update((r) => {
      r.isExamDownloaded = true;
    });
  });
};
