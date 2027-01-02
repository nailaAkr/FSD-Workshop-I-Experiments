function getuser(){
    return new Promise((resolve, reject)=>{
        const userData = new Promise((resolve, reject)=>{
let user = true;
if(user){
    reject(new Error("user not exists"));
}
else{
    resolve({
        username: "Naila Akram",
        role: "ML Engineer",
});
}
});
    })
}

async function fetchUser(){
    const response = await getuser()
    console.log(response);

}
fetchUser();
console.log("Hello");
