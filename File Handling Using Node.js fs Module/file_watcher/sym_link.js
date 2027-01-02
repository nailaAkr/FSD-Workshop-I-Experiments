import fs from 'fs';
fs.symlink("notes.text", "Link.text", (err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("Symbolic Link created");
})

fs.stat("Link.text", (err, stats)=>{
    if(err){
    console.log(err);
    return
}
console.log(stats.isFile());
})

fs.lstat("link.text", (err, stats)=>{
    if(err){
        console.log(err);
        return
    }
    console.log(stats.isSymbolicLink());
})

fs.rename("notes.text", "new_notes.text", ()=>{
    if(err){
    console.log(err);
    return
    }
    console.log("File renamed");
})

fs.truncate('new_notes.text', (err)=>{
    if(err){
        console.log()
    }
})

fs.unlink("notes.text", (err)=>{
    if(err){
        console.log("File is deleted")
    }
})

