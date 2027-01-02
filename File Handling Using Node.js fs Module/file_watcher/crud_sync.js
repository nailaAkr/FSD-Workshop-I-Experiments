import fs from 'fs/promises';

async function fileOperations() {
    try {
        // Create a file
        await fs.writeFile("notes.txt", "Hello World");
        console.log("File created successfully");

        // Read the file
        let data = await fs.readFile("notes.txt", "utf8");
        console.log("Data:", data);

        // Append data
        await fs.appendFile("notes.txt", "\nWelcome to Node.js");
        console.log("Data appended successfully");

        // Read updated file
        data = await fs.readFile("notes.txt", "utf8");
        console.log("Updated Data:", data);

        // Delete the file
        await fs.unlink("notes.txt");
        console.log("File deleted successfully");

    } catch (error) {
        console.log("Error:", error.message);
    }
}

fileOperations();