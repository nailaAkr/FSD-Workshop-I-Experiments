const dbName = "studentDB";

const database = db.getSiblingDB(dbName);

if (!database.getCollectionNames().includes("students")) {
    database.createCollection("students");
}

console.log("Database:", dbName);
console.log("Collection: students");