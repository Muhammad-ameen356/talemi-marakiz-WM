import TABLE_NAMES from "constants/tableName";
import database from "database";

export default async function syncMadarisWithTehsil(apiData) {
  try {
    if (!database) throw new Error("Database is undefined");

    const collection = database.collections.get(TABLE_NAMES.MADARIS_WITH_TEHSIL);

    // `write` supports an async callback; we must await async fetches inside it.
    await database.write(async () => {
      const existingRecords = await collection.query().fetch();
      const recordMap = new Map();

      existingRecords.forEach((r) => {
        const key = `${r.serverId}-${r.teacherId}`;
        recordMap.set(key, r);
      });

      for (const apiItem of apiData) {
        const key = `${apiItem.id}-${apiItem.teacherId}`;
        const record = recordMap.get(key);

        if (record) {
          await record.update((r) => {
            Object.keys(apiItem).forEach((prop) => {
              if (["id", "serverId", "teacherId"].includes(prop)) return;
              if (prop in r) r[prop] = apiItem[prop];
            });
          });
        } else {
          await collection.create((r) => {
            r.serverId = apiItem.id;
            r.teacherId = apiItem.teacherId;
            r.studentsCount = apiItem.studentsCount ?? 0;

            Object.keys(apiItem).forEach((prop) => {
              if (["id", "serverId", "teacherId", "studentsCount"].includes(prop)) return;
              if (prop in r) r[prop] = apiItem[prop];
            });
          });
        }
      }
    });

    console.log("Madarsas synced successfully!");
  } catch (error) {
    console.error("Sync Error:", error?.stack || error);
  }
}

export async function getAllMadarisWithTehsilData() {
  try {
    const tehsilsCollection = database.collections.get(TABLE_NAMES.MADARIS_WITH_TEHSIL);
    const madarisWithTehsil = await tehsilsCollection.query().fetch(); // <- fetch instead of observe
    console.log("All Madaris With Tehsil:", madarisWithTehsil);
    return madarisWithTehsil;
  } catch (error) {
    console.error("Error fetching madaris with tehsil:", error);
    return [];
  }
}
