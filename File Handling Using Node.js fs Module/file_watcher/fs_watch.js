const fs = require('fs')

fs.watch("info.txt", (eventType, filename)=>{
    console.log("Event Type: ", eventType);
    console.log("Filename: ", filename);
})

fs.unlike("info.txt", (err)=>{
    if(err){
        console.log("File is deleted");
    }
})
