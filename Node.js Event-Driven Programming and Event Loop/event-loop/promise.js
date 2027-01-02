const promise1 = new Promise((resolve, reject) => {
    let success = false;
    if (success) {
        const user = {
            id: 1,
            name: "Naila",
            age: 20
        };
        resolve(user);
    }
    else {
        reject("Operation is failed");
    }
});
console.log(promise1);


const promise2 = new Promise((resolve, reject) => {
    let success = true;
    if (success) {
        const user = {
            id: 10,
            name: "Naila Akram",
            age: 21
        };
        resolve(user);
    }
    else {
        reject(new Error("Operation is failed"))
    }
});
console.log(promise2);



 const PromisesAll = [promise1, promise2];


// Promise.all([promise1, promise2])
//     .then((response) => {
//     console.log(result);
// })
//     .catch((error) => {
//         console.log(error.name);
//     })
//     .finally(() => {
//         console.log("finally block");
//     })

// Promise.race([promise1, promise2])
// .then((response)=>{
// console.log(response)
// })
// .catch((error)=>{
// console.log(error.name)
// })
// .finally(()=>{
//     console.log("Finally blocked")
// })


// Promise.allSettled([promise1, promise2])
// .then((response)=>{
//     console.log(response)
// })
// .catch((error)=>{
//     console.log(error.name)
// })


Promise.any([promise1, promise2])
.then((response)=>{
   return response;
})
.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error.name)
})
