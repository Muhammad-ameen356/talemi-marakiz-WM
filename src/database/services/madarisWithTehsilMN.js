import database from "database";

export async function syncMadarisWithTehsil(apiData) {
  try {
    if (!database) throw new Error("Database is undefined");

    const collection = database.collections.get("madarsa_with_tehsil");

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
