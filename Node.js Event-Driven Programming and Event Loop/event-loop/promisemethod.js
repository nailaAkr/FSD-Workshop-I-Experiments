const promise1 = new Promise((resolve, reject)=>{
    let success = true;
    if(success){
        resolve({
        username: "Naila Akram",
        location: "Ghaziabad"
        })
        
    }    
    else{
        reject(new Error("user not fetched"))
    }
});

const promise2= new Promise((resolve, reject)=>{
    let success = false;
    if(success){
        resolve({
        username: "Nameerah Hussain",
        location: "Ghaziabad"
        })
        
    }    
    else{
        reject(new Error("user not fetched"))
    }
});


console.log(promise1);

Promise.all([promise1, promise2]);
