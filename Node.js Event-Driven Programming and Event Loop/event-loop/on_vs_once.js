import EventEmitter from "node:events";

const emitter = new EventEmitter()

emitter.on("login", ()=>{
    console.log("User logged in using on() method");
})

emitter.once("login", ()=>{
    console.log("User logged in using once() method")
})

console.log("First login");
emitter.emit("login")

console.log("Second login");
emitter.emit("login")

console.log("Third login");
emitter.emit("login")

// welcome msg-> database save->send notification
emitter.emit("userSignup", ()=>{
    console.log("User signed up");
})

emitter.emit("addToDatabase", ()=>{
    console.log("added to the database");
})

emitter.on("Signup", ()=>{
console.log("welcome back");
})

emitter.emit("Email", ()=>{
    console.log("Email sent");
})